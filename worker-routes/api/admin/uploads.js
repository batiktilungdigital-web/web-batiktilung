import { requireAdmin } from '../../_shared/access-auth.js';
import { jsonResponse, sameOriginRequest } from '../../_shared/http.js';

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

function detectImage(bytes) {
    if (
        bytes.length >= 3 &&
        bytes[0] === 0xff &&
        bytes[1] === 0xd8 &&
        bytes[2] === 0xff
    ) {
        return { extension: 'jpg', contentType: 'image/jpeg' };
    }
    if (
        bytes.length >= 8 &&
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4e &&
        bytes[3] === 0x47 &&
        bytes[4] === 0x0d &&
        bytes[5] === 0x0a &&
        bytes[6] === 0x1a &&
        bytes[7] === 0x0a
    ) {
        return { extension: 'png', contentType: 'image/png' };
    }
    if (
        bytes.length >= 12 &&
        String.fromCharCode.apply(null, bytes.slice(0, 4)) === 'RIFF' &&
        String.fromCharCode.apply(null, bytes.slice(8, 12)) === 'WEBP'
    ) {
        return { extension: 'webp', contentType: 'image/webp' };
    }
    return null;
}

export async function onRequestPost(context) {
    const { request, env } = context;
    const admin = await requireAdmin(request, env);
    if (admin instanceof Response) {
        return admin;
    }
    if (!sameOriginRequest(request)) {
        return jsonResponse({ error: 'Permintaan lintas situs ditolak.' }, 403);
    }
    if (!env.SITE_MEDIA) {
        return jsonResponse({ error: 'Binding R2 SITE_MEDIA belum dipasang.' }, 503);
    }
    if (Number(request.headers.get('Content-Length') || 0) > MAX_IMAGE_BYTES + 65536) {
        return jsonResponse({ error: 'Ukuran gambar maksimal 8 MB.' }, 413);
    }

    let form;
    try {
        form = await request.formData();
    } catch (error) {
        return jsonResponse({ error: 'Form upload tidak valid.' }, 400);
    }
    const file = form.get('file');
    if (!file || typeof file.arrayBuffer !== 'function' || file.size === 0) {
        return jsonResponse({ error: 'Pilih gambar yang akan diunggah.' }, 400);
    }
    if (file.size > MAX_IMAGE_BYTES) {
        return jsonResponse({ error: 'Ukuran gambar maksimal 8 MB.' }, 413);
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const image = detectImage(bytes);
    if (!image) {
        return jsonResponse({ error: 'Format gambar harus JPG, PNG, atau WebP.' }, 415);
    }

    const filename = 'image-' + crypto.randomUUID() + '.' + image.extension;
    try {
        await env.SITE_MEDIA.put(filename, bytes, {
            httpMetadata: {
                contentType: image.contentType,
                cacheControl: 'public, max-age=31536000, immutable'
            }
        });
    } catch (error) {
        console.error('Gambar admin gagal disimpan ke R2:', error);
        return jsonResponse({ error: 'Gambar gagal disimpan ke R2.' }, 503);
    }

    return jsonResponse({ url: '/media/' + filename });
}
