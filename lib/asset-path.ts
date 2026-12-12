/**
 * Prefixes a /public asset path with the GitHub Pages base path (e.g. "/pangasinan-heritage").
 *
 * next/link adds the base path to links automatically, but plain asset URLs used
 * with `images.unoptimized` do not get it, so images would 404 on GitHub Pages
 * without this helper.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBasePath(src: string): string {
  if (!src.startsWith("/") || src.startsWith("//")) return src; // external or relative URL
  if (BASE_PATH && src.startsWith(`${BASE_PATH}/`)) return src; // already prefixed
  return `${BASE_PATH}${src}`;
}
