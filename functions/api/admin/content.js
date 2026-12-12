import { requireAdmin } from '../../_shared/access-auth.js';
import { jsonResponse, sameOriginRequest } from '../../_shared/http.js';
import { readSiteContent, validateSiteContent } from '../../_shared/site-content.js';

export async function onRequest(context) {
    const { request, env } = context;
    const admin = await requireAdmin(request, env);
    if (admin instanceof Response) {
        return admin;
    }

    if (request.method === 'GET') {
        try {
            const content = await readSiteContent(request, env);
            return jsonResponse({ content: content });
        } catch (error) {
            return jsonResponse({ error: error.message || 'Konten situs gagal dimuat.' }, 503);
        }
    }

    if (request.method !== 'PUT') {
        return jsonResponse({ error: 'Metode request tidak didukung.' }, 405);
    }
    if (!sameOriginRequest(request)) {
        return jsonResponse({ error: 'Permintaan lintas situs ditolak.' }, 403);
    }
    if (!env.SITE_CONTENT_DB) {
        return jsonResponse({ error: 'Binding D1 SITE_CONTENT_DB belum dipasang.' }, 503);
    }

    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > 1024 * 1024) {
        return jsonResponse({ error: 'Konten melebihi batas ukuran 1 MB.' }, 413);
    }

    let content;
    try {
        content = await request.json();
        validateSiteContent(content);
    } catch (error) {
        return jsonResponse({ error: error.message || 'Format JSON tidak valid.' }, 400);
    }

    try {
        await env.SITE_CONTENT_DB.prepare(
            'INSERT INTO site_content (id, content_json, updated_at, updated_by) ' +
            'VALUES (?, ?, datetime(\'now\'), ?) ' +
            'ON CONFLICT(id) DO UPDATE SET content_json = excluded.content_json, ' +
            'updated_at = excluded.updated_at, updated_by = excluded.updated_by'
        ).bind('site', JSON.stringify(content), admin.email).run();
        return jsonResponse({ saved: true });
    } catch (error) {
        console.error('Konten admin gagal disimpan ke D1:', error);
        return jsonResponse({ error: 'Konten gagal disimpan ke D1.' }, 503);
    }
}
