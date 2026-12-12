const ALLOWED_BLOCKS = new Set([
    'collection',
    'reviews',
    'steps',
    'location',
    'faq',
    'callout'
]);
const MAX_CONTENT_BYTES = 1024 * 1024;
const MAX_STRING_LENGTH = 20000;

export async function readSiteContent(request, env) {
    if (env.SITE_CONTENT_DB) {
        const row = await env.SITE_CONTENT_DB
            .prepare('SELECT content_json FROM site_content WHERE id = ?')
            .bind('site')
            .first();
        if (row) {
            let content;
            try {
                content = JSON.parse(row.content_json);
            } catch (error) {
                throw new Error('Data konten di D1 bukan JSON yang valid.');
            }
            validateSiteContent(content);
            return content;
        }
    }

    const fallbackUrl = new URL('/content/site.json', request.url);
    const response = await env.ASSETS.fetch(fallbackUrl);
    if (!response.ok) {
        throw new Error('Konten bawaan situs tidak dapat dimuat.');
    }
    const content = await response.json();
    validateSiteContent(content);
    return content;
}

export function validateSiteContent(content) {
    if (
        !content ||
        typeof content !== 'object' ||
        Array.isArray(content) ||
        !Array.isArray(content.sections)
    ) {
        throw new Error('Format konten situs tidak valid.');
    }

    if (
        !content.qrPromo ||
        !Array.isArray(content.qrPromo.salesNames) ||
        content.qrPromo.salesNames.length === 0 ||
        content.qrPromo.salesNames.length > 30
    ) {
        throw new Error('Popup promo harus memiliki 1 sampai 30 nama sales.');
    }

    if (new TextEncoder().encode(JSON.stringify(content)).length > MAX_CONTENT_BYTES) {
        throw new Error('Konten situs melebihi batas ukuran 1 MB.');
    }

    content.sections.forEach(function (section) {
        if (!section || !ALLOWED_BLOCKS.has(section._block)) {
            throw new Error('Konten memuat jenis blok yang tidak didukung.');
        }
    });

    const pending = [{ value: content, depth: 0 }];
    while (pending.length) {
        const current = pending.pop();
        if (current.depth > 20) {
            throw new Error('Struktur konten terlalu dalam.');
        }
        if (typeof current.value === 'string' && current.value.length > MAX_STRING_LENGTH) {
            throw new Error('Salah satu teks konten terlalu panjang.');
        }
        if (Array.isArray(current.value)) {
            if (current.value.length > 200) {
                throw new Error('Daftar konten melebihi batas 200 item.');
            }
            current.value.forEach(function (value) {
                pending.push({ value: value, depth: current.depth + 1 });
            });
        } else if (current.value && typeof current.value === 'object') {
            Object.keys(current.value).forEach(function (key) {
                if (key === '__proto__' || key === 'prototype' || key === 'constructor') {
                    throw new Error('Nama properti konten tidak diperbolehkan.');
                }
                pending.push({
                    value: current.value[key],
                    depth: current.depth + 1
                });
            });
        }
    }

    return content;
}
