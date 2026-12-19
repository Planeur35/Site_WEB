import type { ClubHistory, SiteSettings } from '@/lib/sanity/types';

/** True when the association history has something to show (an introduction, a text or an anecdote, in either language). */
export function hasHistoryContent(history: ClubHistory | null | undefined): boolean {
  if (!history) return false;
  const hasText = (value?: { fr?: string; en?: string }) => Boolean(value?.fr?.trim() || value?.en?.trim());
  const hasBlocks = (value?: { fr?: unknown[]; en?: unknown[] }) => Boolean(value?.fr?.length || value?.en?.length);
  return hasText(history.intro) || hasBlocks(history.body) || (history.anecdotes?.length ?? 0) > 0;
}

/**
 * Pages that are currently off, as navigation keys (see navItems.ts):
 * - Webcam and Gallery are off unless switched on in the Studio (Réglages du site, onglet « Pages optionnelles »);
 * - History is off while the « Histoire de l’association » document is empty.
 */
export function disabledPageKeys(
  settings: Pick<SiteSettings, 'showWebcamPage' | 'showGalleryPage'> | null | undefined,
  history?: ClubHistory | null,
): string[] {
  const keys: string[] = [];
  if (!settings?.showWebcamPage) keys.push('webcam');
  if (!settings?.showGalleryPage) keys.push('gallery');
  if (!hasHistoryContent(history)) keys.push('history');
  return keys;
}
