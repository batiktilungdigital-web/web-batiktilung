import { jsonResponse } from './http.js';

const JWKS_CACHE_DURATION = 15 * 60 * 1000;
let cachedKeys;
let keysExpireAt = 0;

class AccessKeyFetchError extends Error {}

function decodeBase64Url(value) {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized + '='.repeat((4 - normalized.length % 4) % 4);
    const binary = atob(padded);
    return Uint8Array.from(binary, function (character) {
        return character.charCodeAt(0);
    });
}

function parseJwtPart(value) {
    return JSON.parse(new TextDecoder().decode(decodeBase64Url(value)));
}

async function loadAccessKeys(teamDomain, forceRefresh) {
    if (!forceRefresh && cachedKeys && Date.now() < keysExpireAt) {
        return cachedKeys;
    }

    let response;
    try {
        response = await fetch('https://' + teamDomain + '/cdn-cgi/access/certs');
    } catch (error) {
        throw new AccessKeyFetchError('Kunci verifikasi Cloudflare Access tidak dapat dijangkau.');
    }

    if (!response.ok) {
        throw new AccessKeyFetchError('Cloudflare Access mengembalikan kesalahan saat memuat kunci.');
    }

    const keySet = await response.json();
    if (!keySet || !Array.isArray(keySet.keys) || keySet.keys.length === 0) {
        throw new AccessKeyFetchError('Kunci verifikasi Cloudflare Access tidak tersedia.');
    }

    cachedKeys = keySet.keys;
    keysExpireAt = Date.now() + JWKS_CACHE_DURATION;
    return cachedKeys;
}

async function tokenHasValidSignature(parts, teamDomain) {
    const header = parseJwtPart(parts[0]);
    if (!header || header.alg !== 'RS256' || typeof header.kid !== 'string') {
        return false;
    }

    let keys = await loadAccessKeys(teamDomain, false);
    let jwk = keys.find(function (key) {
        return key.kid === header.kid;
    });

    if (!jwk) {
        keys = await loadAccessKeys(teamDomain, true);
        jwk = keys.find(function (key) {
            return key.kid === header.kid;
        });
    }
    if (!jwk) {
        return false;
    }

    const publicKey = await crypto.subtle.importKey(
        'jwk',
        jwk,
        { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
        false,
        ['verify']
    );
    return crypto.subtle.verify(
        'RSASSA-PKCS1-v1_5',
        publicKey,
        decodeBase64Url(parts[2]),
        new TextEncoder().encode(parts[0] + '.' + parts[1])
    );
}

export async function requireAdmin(request, env) {
    const teamDomain = String(env.CF_ACCESS_TEAM_DOMAIN || '').trim().toLowerCase();
    const expectedAudience = String(env.CF_ACCESS_AUD || '').trim();
    const adminEmail = String(env.ADMIN_EMAIL || '').trim().toLowerCase();
    if (
        !/^[a-z0-9-]+\.cloudflareaccess\.com$/.test(teamDomain) ||
        !expectedAudience ||
        !adminEmail
    ) {
        return jsonResponse({ error: 'Akses admin belum dikonfigurasi di Cloudflare.' }, 503);
    }

    const token = request.headers.get('Cf-Access-Jwt-Assertion');
    if (!token || token.length > 16384) {
        return jsonResponse({ error: 'Login admin diperlukan melalui Cloudflare Access.' }, 401);
    }

    const parts = token.split('.');
    if (parts.length !== 3) {
        return jsonResponse({ error: 'Token Cloudflare Access tidak valid.' }, 401);
    }

    let claims;
    try {
        claims = parseJwtPart(parts[1]);
        const validSignature = await tokenHasValidSignature(parts, teamDomain);
        const audience = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
        const now = Math.floor(Date.now() / 1000);
        if (
            !validSignature ||
            claims.iss !== 'https://' + teamDomain ||
            !audience.includes(expectedAudience) ||
            !Number.isFinite(claims.exp) ||
            claims.exp <= now ||
            (Number.isFinite(claims.nbf) && claims.nbf > now) ||
            String(claims.email || '').trim().toLowerCase() !== adminEmail
        ) {
            return jsonResponse({ error: 'Akun ini tidak diizinkan mengelola situs.' }, 401);
        }
    } catch (error) {
        if (error instanceof AccessKeyFetchError) {
            return jsonResponse({ error: error.message }, 503);
        }
        return jsonResponse({ error: 'Token Cloudflare Access tidak dapat diverifikasi.' }, 401);
    }

    return { email: adminEmail };
}
