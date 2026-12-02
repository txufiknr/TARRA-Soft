/**
 * Build absolute canonical URLs from the one configured site origin.
 * Route query strings and hashes are intentionally excluded.
 */
export function useCanonicalUrl(path?: string): string {
  const config = useRuntimeConfig();
  const route = useRoute();
  const origin = String(config.public.siteUrl).replace(/\/+$/, "");
  const pathname = path ?? route.path;
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  return new URL(normalizedPath, `${origin}/`).toString();
}
