const RAW = (import.meta.env?.VITE_API_URL ?? '').toString().trim();

// If VITE_API_URL is missing, default to '/api' (Laravel default prefix)
export const API_URL = RAW ? RAW.replace(/\/+$/, '') : '/api';

// Build a full URL from a relative/absolute path
export function apiPath(path: string) {
  if (!path) return API_URL;
  if (/^https?:\/\//i.test(path)) return path;       // already absolute
  const p = path.startsWith('/') ? path : `/${path}`; // ensure leading slash
  return `${API_URL}${p}`;
}

export async function fetchJSON<T>(path: string, init?: RequestInit): Promise<T> {
  const url = apiPath(path);
  const res = await fetch(url, {
    ...init,
    headers: { Accept: 'application/json', ...(init?.headers ?? {}) },
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`HTTP ${res.status} ${res.statusText} @ ${url}\n${body.slice(0, 300)}`);
  }
  return res.json() as Promise<T>;
}
