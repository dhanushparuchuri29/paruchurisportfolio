import type { SyntheticEvent } from 'react';

/**
 * Site images are served from jsDelivr (much faster than Netlify for many visitors).
 * The URL is pinned to a commit, so it never changes under us. Images added after
 * that commit aren't on the CDN yet; bump CDN_COMMIT after pushing new images.
 */
const CDN_COMMIT = 'fc83b07';
const CDN_BASE = `https://cdn.jsdelivr.net/gh/dhanushparuchuri29/paruchurisportfolio@${CDN_COMMIT}/public`;

/** Local path ("/assets/x.webp") -> CDN URL in production. External URLs pass through. */
export function cdn(path: string): string {
  if (!import.meta.env.PROD || !path.startsWith('/')) return path;
  return CDN_BASE + path;
}

/** Props for an <img> that loads from the CDN and falls back to Netlify if the CDN fails. */
export function cdnImg(path: string) {
  return {
    src: cdn(path),
    onError: (e: SyntheticEvent<HTMLImageElement>) => {
      const img = e.currentTarget;
      if (img.dataset.fellBack) return;
      img.dataset.fellBack = '1';
      img.src = path;
    },
  };
}
