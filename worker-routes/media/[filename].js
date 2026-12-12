import { jsonResponse } from '../_shared/http.js';

const ALLOWED_FILENAME = /^image-[0-9a-f-]{36}\.(jpg|png|webp)$/i;

export async function onRequestGet(context) {
    const filename = String(context.params.filename || '');
    if (!ALLOWED_FILENAME.test(filename)) {
        return jsonResponse({ error: 'Gambar tidak ditemukan.' }, 404);
    }
    if (!context.env.SITE_MEDIA) {
        return jsonResponse({ error: 'Penyimpanan gambar belum dikonfigurasi.' }, 503);
    }

    const object = await context.env.SITE_MEDIA.get(filename);
    if (!object) {
        return jsonResponse({ error: 'Gambar tidak ditemukan.' }, 404);
    }

    return new Response(object.body, {
        headers: {
            'Content-Type': (object.httpMetadata && object.httpMetadata.contentType) || 'application/octet-stream',
            'Cache-Control': (object.httpMetadata && object.httpMetadata.cacheControl) || 'public, max-age=3600',
            'ETag': object.httpEtag,
            'X-Content-Type-Options': 'nosniff'
        }
    });
}
