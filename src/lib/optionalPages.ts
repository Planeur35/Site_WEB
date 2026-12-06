import type { SiteSettings } from '@/lib/sanity/types';

/**
 * Optional pages are off unless switched on in the Studio (Réglages du site, onglet « Pages optionnelles »).
 * Returns the navigation keys (see navItems.ts) of the pages that are currently off.
 */
export function disabledPageKeys(settings: Pick<SiteSettings, 'showWebcamPage' | 'showGalleryPage'> | null | undefined): string[] {
  const keys: string[] = [];
  if (!settings?.showWebcamPage) keys.push('webcam');
  if (!settings?.showGalleryPage) keys.push('gallery');
  return keys;
}
