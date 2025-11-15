// Simple API helper to ensure /sanctum/csrf-cookie is fetched and to send JSON requests
export async function ensureCsrf() {
    // Fetch the CSRF cookie for SPA stateful auth
    await fetch('/sanctum/csrf-cookie', { credentials: 'same-origin' });
}

function getCookie(name: string) {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? decodeURIComponent(match[2]) : null;
}

export async function apiJson(path: string, opts: RequestInit = {}) {
    await ensureCsrf();

    const headers = new Headers(opts.headers || {});
    headers.set('Accept', 'application/json');
    if (opts.method && opts.method.toUpperCase() !== 'GET') {
        headers.set('Content-Type', 'application/json');
        const xsrf = getCookie('XSRF-TOKEN');
        if (xsrf) headers.set('X-XSRF-TOKEN', xsrf);
    }

    const res = await fetch(path, {
        credentials: 'same-origin',
        ...opts,
        headers,
    });

    // Try parse JSON, fallback to text
    const text = await res.text();
    let data: any = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }

    if (!res.ok) throw { status: res.status, data };
    return data;
}

export default { ensureCsrf, apiJson };
