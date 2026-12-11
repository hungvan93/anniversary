const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");

/**
 * Prefix local public asset paths (e.g. `/raw-memories/...`, `/gifs/...`)
 * with Next.js `basePath` so `<img src>`, `<video src>`, and `<audio src>`
 * resolve cleanly on sub-path hosts like GitHub Pages.
 */
export function withBasePath(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (/^(?:https?:|data:|blob:)/i.test(assetPath)) return assetPath;
  if (!BASE_PATH || assetPath === BASE_PATH || assetPath.startsWith(`${BASE_PATH}/`)) {
    return assetPath;
  }
  const normalized = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
  return `${BASE_PATH}${normalized}`;
}
