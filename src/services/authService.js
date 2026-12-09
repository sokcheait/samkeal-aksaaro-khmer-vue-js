// Raw calls to the auth endpoints. Keeping the session lives in stores/auth.ts.
import { errorMessage, postJson, readJson } from './http';

export async function loginRequest(email, password) {
    const r = await postJson('/api/auth/login', { email: email.trim(), password });
    const j = await readJson(r);
    if (!r.ok)
        throw new Error(errorMessage(j, `Login failed (HTTP ${r.status}).`));
    return j;
}

export async function registerRequest(data) {
    const r = await postJson('/api/auth/register', { name: data.name.trim(), email: data.email.trim(), password: data.password });
    const j = await readJson(r);
    if (!r.ok)
        throw new Error(errorMessage(j, `Registration failed (HTTP ${r.status}).`));
    return j;
}

/** Returns the new tokens, or null when the refresh token is no longer valid (401). */
export async function refreshRequest(refreshToken) {
    const r = await postJson('/api/auth/refresh', { refresh_token: refreshToken });
    if (r.status === 401)
        return null;
    const j = await readJson(r);
    if (!r.ok)
        throw new Error(errorMessage(j, `Session refresh failed (HTTP ${r.status}).`));
    return j;
}

export function logoutRequest(refreshToken) {
    return postJson('/api/auth/logout', { refresh_token: refreshToken }).catch(() => { });
}
