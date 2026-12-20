// Client HTTP centralisé : toutes les pages passent par ici.
// - Si VITE_API_URL est défini -> appelle le backend Express.
// - Sinon -> lève une erreur spéciale 'NO_BACKEND' captée par services.ts qui bascule sur mocks.
import { API_BASE_URL, API_TIMEOUT_MS, isApiConfigured } from './config';
import type { ApiResponse } from './types';

export class NoBackendError extends Error {
  constructor() {
    super('NO_BACKEND');
    this.name = 'NoBackendError';
  }
}

async function fetchWithTimeout(url: string, init?: RequestInit): Promise<Response> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), API_TIMEOUT_MS);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  if (!isApiConfigured()) throw new NoBackendError();
  const res = await fetchWithTimeout(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
  });
  if (!res.ok) throw new Error(`API ${res.status} sur ${path}`);
  const json = (await res.json()) as ApiResponse<T> | T;
  // Supporte les 2 formats : {success,data} ou data brute
  if (json && typeof json === 'object' && 'success' in (json as object) && 'data' in (json as object)) {
    return (json as ApiResponse<T>).data;
  }
  return json as T;
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  if (!isApiConfigured()) throw new NoBackendError();
  const res = await fetchWithTimeout(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`API ${res.status} sur ${path}`);
  const json = (await res.json()) as ApiResponse<T> | T;
  if (json && typeof json === 'object' && 'data' in (json as object)) {
    return (json as ApiResponse<T>).data;
  }
  return json as T;
}

export async function apiPut<T>(path: string, body: unknown): Promise<T> {
  if (!isApiConfigured()) throw new NoBackendError();
  const res = await fetchWithTimeout(`${API_BASE_URL}${path}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`API ${res.status} sur ${path}`);
  return (await res.json()) as T;
}

export async function apiDelete<T>(path: string): Promise<T> {
  if (!isApiConfigured()) throw new NoBackendError();
  const res = await fetchWithTimeout(`${API_BASE_URL}${path}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`API ${res.status} sur ${path}`);
  return (await res.json()) as T;
}
