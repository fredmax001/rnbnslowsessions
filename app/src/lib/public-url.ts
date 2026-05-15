/**
 * Returns a correctly resolved URL for public directory assets.
 * This handles any deployment path (root or subdirectory) by resolving
 * relative to the current page URL, which is stable with HashRouter.
 */
export function publicUrl(path: string): string {
  // Strip leading slash so path is relative to current page
  const normalized = path.replace(/^\/+/, '');
  return new URL(normalized, window.location.href).href;
}
