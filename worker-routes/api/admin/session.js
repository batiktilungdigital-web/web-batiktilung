import { requireAdmin } from '../../_shared/access-auth.js';
import { jsonResponse } from '../../_shared/http.js';

export async function onRequestGet(context) {
    const admin = await requireAdmin(context.request, context.env);
    if (admin instanceof Response) {
        return admin;
    }
    return jsonResponse({ email: admin.email });
}
