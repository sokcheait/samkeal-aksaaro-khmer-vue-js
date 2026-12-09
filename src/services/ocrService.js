// Calls for the documents: ID card, passport and face compare.
import { useAuthStore } from '../stores/auth';
import { errorMessage } from './http';

async function upload(path, body, signal) {
    const r = await useAuthStore().authFetch(path, { method: 'POST', body, signal });
    const isJson = (r.headers.get('content-type') ?? '').includes('application/json');
    return { r, j: isJson ? await r.json() : null };
}

export async function readDocument(ep, file, signal) {
    const body = new FormData();
    body.append('image', file);
    const { r, j } = await upload(ep.path, body, signal);
    if (r.status === 404 && typeof j?.detail === 'string' && j.detail.includes('not found in the image')) {
        throw new Error(`This is not a ${ep.id === 'id-card' ? 'ID card' : 'passport'}. Please upload another image.`);
    }
    if (!r.ok)
        throw new Error(errorMessage(j, `Scan failed (HTTP ${r.status}).`));
    if (!j)
        throw new Error('The server did not return JSON. Check the proxy for this route.');
    return { data: (j.data ?? j), raw: j };
}

export async function compareFaces(idImage, selfie, signal) {
    const body = new FormData();
    body.append('id_image', idImage);
    body.append('selfie', selfie);
    const { r, j } = await upload('/api/face-compare', body, signal);
    if (!r.ok)
        throw new Error(errorMessage(j, `Compare failed (HTTP ${r.status}).`));
    const d = (j?.data ?? j);
    if (typeof d?.score !== 'number')
        throw new Error('The server returned an unexpected response.');
    return d;
}
