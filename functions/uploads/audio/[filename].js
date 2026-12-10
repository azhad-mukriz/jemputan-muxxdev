export async function onRequestGet(context) {
  const { request, env, params } = context;
  const rawName = String(params?.filename || '');

  if (!/^[a-zA-Z0-9._-]+\.mp3$/i.test(rawName)) {
    return new Response('Nama fail audio tidak sah.', { status: 400 });
  }

  if (!env.MEDIA_BUCKET) {
    return new Response('Storan R2 belum dikonfigurasi.', { status: 503 });
  }

  const key = `audio/${rawName}`;
  const rangeHeader = request.headers.get('range');

  if (rangeHeader) {
    const object = await env.MEDIA_BUCKET.get(key, { range: request.headers });
    if (!object) {
      return new Response('Fail audio tidak dijumpai.', { status: 404 });
    }

    const total = object.size;
    const range = object.range || {};
    const offset = typeof range.offset === 'number' ? range.offset : 0;
    const length = typeof range.length === 'number' ? range.length : total - offset;
    const end = Math.min(total - 1, offset + length - 1);

    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set('Content-Type', 'audio/mpeg');
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    headers.set('Content-Range', `bytes ${offset}-${end}/${total}`);
    headers.set('Content-Length', String(end - offset + 1));

    return new Response(object.body, { status: 206, headers });
  }

  const object = await env.MEDIA_BUCKET.get(key);
  if (!object) {
    return new Response('Fail audio tidak dijumpai.', { status: 404 });
  }

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('Content-Type', 'audio/mpeg');
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  headers.set('Content-Length', String(object.size));

  return new Response(object.body, { status: 200, headers });
}
