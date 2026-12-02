export const BASE_PATH = "/portfolio";

/**
 * Prefixes local `/assets/...` paths with `BASE_PATH` so static assets resolve
 * cleanly both locally (`localhost:3000/portfolio`) and when proxied at
 * `charlievavrik.com/portfolio`. Leaves external `http(s)://` URLs untouched.
 */
export function assetPath(path: string): string {
  if (!path.startsWith("/") || path.startsWith(BASE_PATH)) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}
