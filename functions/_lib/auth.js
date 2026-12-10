const DEFAULT_ADMIN_PASSWORD = 'muxxdev2026';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (str.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function timingSafeEqualStrings(a, b) {
  const bytesA = encoder.encode(String(a));
  const bytesB = encoder.encode(String(b));
  if (bytesA.length !== bytesB.length) return false;
  let diff = 0;
  for (let i = 0; i < bytesA.length; i += 1) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

export function getAdminPassword(env) {
  return String(env?.ADMIN_PASSWORD || '').trim() || DEFAULT_ADMIN_PASSWORD;
}

export function isUsingDefaultPassword(env) {
  return !String(env?.ADMIN_PASSWORD || '').trim();
}

async function getSigningKey(env) {
  let secretStr = String(env?.SESSION_SECRET || '').trim();
  if (!secretStr) {
    const hashBuf = await crypto.subtle.digest(
      'SHA-256',
      encoder.encode(`jemputan-muxxdev-session::${getAdminPassword(env)}`)
    );
    secretStr = Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secretStr),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
}

async function hmacBase64Url(env, data) {
  const key = await getSigningKey(env);
  const sigBuf = await crypto.subtle.sign('HMAC', key, encoder.encode(data));
  return toBase64Url(new Uint8Array(sigBuf));
}

export function verifyAdminPassword(input, env) {
  return timingSafeEqualStrings(String(input || ''), getAdminPassword(env));
}

export async function createSessionToken(env) {
  const payloadJson = JSON.stringify({
    role: 'admin',
    exp: Date.now() + SESSION_TTL_MS,
  });
  const payload = toBase64Url(encoder.encode(payloadJson));
  const sig = await hmacBase64Url(env, payload);
  return `${payload}.${sig}`;
}

export async function verifySessionToken(token, env) {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = await hmacBase64Url(env, payload);
  if (!timingSafeEqualStrings(sig, expectedSig)) return false;

  try {
    const decoded = JSON.parse(decoder.decode(fromBase64Url(payload)));
    return (
      decoded?.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

export function extractBearerToken(request, url) {
  const authHeader = request.headers.get('authorization') || '';
  if (authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const queryToken = url?.searchParams?.get('token');
  if (queryToken) return queryToken.trim();
  return '';
}
