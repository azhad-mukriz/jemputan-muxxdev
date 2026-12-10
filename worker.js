import { onRequest as handleApi } from './functions/api/[[path]].js';
import { onRequestGet as handleAudio } from './functions/uploads/audio/[filename].js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/api/')) {
      return handleApi({ request, env, ctx, params: {} });
    }

    if (url.pathname.startsWith('/uploads/audio/')) {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return new Response('Method Not Allowed', { status: 405 });
      }
      const filename = decodeURIComponent(url.pathname.slice('/uploads/audio/'.length));
      return handleAudio({ request, env, ctx, params: { filename } });
    }

    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};
