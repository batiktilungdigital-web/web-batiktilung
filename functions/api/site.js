import { jsonResponse } from '../_shared/http.js';
import { readSiteContent } from '../_shared/site-content.js';

export async function onRequestGet(context) {
    try {
        const content = await readSiteContent(context.request, context.env);
        return jsonResponse(content);
    } catch (error) {
        console.error('Konten publik situs gagal dimuat:', error);
        return jsonResponse({ error: 'Konten situs sementara tidak tersedia.' }, 503);
    }
}
