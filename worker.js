import { jsonResponse } from './worker-routes/_shared/http.js';
import { onRequestGet as getSiteContent } from './worker-routes/api/site.js';
import { onRequest as manageSiteContent } from './worker-routes/api/admin/content.js';
import { onRequestGet as getAdminSession } from './worker-routes/api/admin/session.js';
import { onRequestPost as uploadAdminImage } from './worker-routes/api/admin/uploads.js';
import { onRequestGet as getMedia } from './worker-routes/media/[filename].js';

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const context = { request: request, env: env };

        if (url.pathname === '/api/site') {
            if (request.method !== 'GET') {
                return jsonResponse({ error: 'Metode request tidak didukung.' }, 405);
            }
            return getSiteContent(context);
        }

        if (url.pathname === '/api/admin/session') {
            if (request.method !== 'GET') {
                return jsonResponse({ error: 'Metode request tidak didukung.' }, 405);
            }
            return getAdminSession(context);
        }

        if (url.pathname === '/api/admin/content') {
            return manageSiteContent(context);
        }

        if (url.pathname === '/api/admin/uploads') {
            if (request.method !== 'POST') {
                return jsonResponse({ error: 'Metode request tidak didukung.' }, 405);
            }
            return uploadAdminImage(context);
        }

        const mediaMatch = url.pathname.match(/^\/media\/([^/]+)$/);
        if (mediaMatch) {
            if (request.method !== 'GET') {
                return jsonResponse({ error: 'Metode request tidak didukung.' }, 405);
            }
            return getMedia({
                request: request,
                env: env,
                params: { filename: decodeURIComponent(mediaMatch[1]) }
            });
        }

        return env.ASSETS.fetch(request);
    }
};
