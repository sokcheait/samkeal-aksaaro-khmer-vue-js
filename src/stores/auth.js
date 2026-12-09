import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import { API, OFFLINE, readJson } from '../services/http';
import { loginRequest, logoutRequest, refreshRequest, registerRequest } from '../services/authService';

const KEY = 'ocr_session';
const SKEW = 30_000; // refresh 30 s before the access token expires
const EXPIRED = 'Your session has expired. Please sign in again.';
const stores = [() => sessionStorage, () => localStorage];

// ---------- storage ("stay signed in" = localStorage, otherwise sessionStorage) ----------

function read() {
    for (const get of stores) {
        try {
            const raw = get().getItem(KEY);
            if (!raw)
                continue;
            const s = JSON.parse(raw);
            if (s.accessToken && s.refreshToken)
                return s;
            get().removeItem(KEY);
        }
        catch { /* blocked or damaged storage: signed out */ }
    }
    return null;
}
const isRemembered = () => { try {
    return localStorage.getItem(KEY) !== null;
}
catch {
    return false;
} };

function write(s, remember) {
    for (const get of stores) {
        try {
            get().removeItem(KEY);
        }
        catch { /* ignore */ }
    }
    if (!s)
        return;
    try {
        (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(s));
    }
    catch { /* memory only */ }
}
const toUser = (j) => ({ id: j.id ?? null, name: j.name, email: j.email ?? null, role: j.role });

function toSession(j) {
    if (!j?.access_token || !j?.refresh_token || !j?.user)
        throw new Error('Invalid response from server.');
    return {
        accessToken: j.access_token, refreshToken: j.refresh_token,
        expiresAt: Date.now() + Number(j.expires_in) * 1000, user: toUser(j.user),
    };
}

export const useAuthStore = defineStore('auth', () => {
    const session = ref(read());
    const checking = ref(session.value !== null);
    const user = computed(() => session.value?.user ?? null);
    let refreshing = null;
    function apply(next, remember) {
        const keep = remember ?? isRemembered();
        session.value = next;
        write(next, keep);
    }
    const clearLocal = () => apply(null);
    /** One refresh at a time: a reused refresh token is treated as theft by the server. */
    function refresh() {
        if (refreshing)
            return refreshing;
        const run = async () => {
            const stored = read();
            const mine = session.value;
            const current = stored && mine && stored.user.id === mine.user.id ? stored : mine;
            if (!current)
                return null;
            const j = await refreshRequest(current.refreshToken);
            if (!j) {
                clearLocal();
                return null;
            }
            const next = {
                accessToken: j.access_token, refreshToken: j.refresh_token,
                expiresAt: Date.now() + Number(j.expires_in) * 1000, user: current.user,
            };
            apply(next);
            return next;
        };
        const p = run().finally(() => { refreshing = null; });
        refreshing = p;
        return p;
    }
    /** fetch() for protected routes: adds the Bearer token, refreshes it when needed, retries once after a 401. */
    async function authFetch(path, init = {}) {
        let s = session.value;
        if (!s)
            throw new Error('You are signed out.');
        if (s.expiresAt - Date.now() < SKEW) {
            s = await refresh();
            if (!s)
                throw new Error(EXPIRED);
        }
        const send = async (token) => {
            const headers = new Headers(init.headers);
            headers.set('Authorization', `Bearer ${token}`);
            if (!headers.has('Accept'))
                headers.set('Accept', 'application/json');
            try {
                return await fetch(`${API}${path}`, { ...init, headers });
            }
            catch (e) {
                if (init.signal?.aborted)
                    throw e;
                throw new Error(OFFLINE);
            }
        };
        let r = await send(s.accessToken);
        if (r.status === 401) {
            const latest = session.value;
            const next = latest && latest.accessToken !== s.accessToken ? latest : await refresh();
            if (!next)
                throw new Error(EXPIRED);
            r = await send(next.accessToken);
        }
        return r;
    }
    async function login(email, password, remember) {
        apply(toSession(await loginRequest(email, password)), remember);
    }
    async function register(data) {
        apply(toSession(await registerRequest(data)), false);
    }
    function logout() {
        if (session.value)
            logoutRequest(session.value.refreshToken);
        clearLocal();
    }
    /** A saved session may be stale (user disabled, secret changed): ask the server once at start-up. */
    async function validate() {
        if (!session.value) {
            checking.value = false;
            return;
        }
        try {
            const r = await authFetch('/api/users/me');
            if (r.status === 401 || r.status === 403)
                clearLocal();
            else if (r.ok && session.value)
                apply({ ...session.value, user: toUser(await readJson(r)) });
        }
        catch { /* server unreachable: keep the session */ }
        finally {
            checking.value = false;
        }
    }
    return { session, user, checking, authFetch, login, register, logout, validate };
});
