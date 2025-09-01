// Tiny helper to build a path with query params (keeps useApi untouched)
export function apiPath(path: string, params?: Record<string, string | number | boolean | undefined>) {
  if (!params || Object.keys(params).length === 0) return path;
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined) continue;
    qs.set(k, String(v));
  }
  const glue = path.includes("?") ? "&" : "?";
  return `${path}${glue}${qs.toString()}`;
}
