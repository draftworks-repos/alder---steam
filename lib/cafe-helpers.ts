import type { CafeItem, MenuCategoryId } from './cafe-data';

export type ActiveOverlay = 'none' | 'mobile-menu' | 'coffee-fab';

/**
 * Ensures only one floating overlay (mobile menu panel OR coffee cup fan)
 * can ever be open at the same time.
 */
export function toggleOverlay(
  current: ActiveOverlay,
  target: Exclude<ActiveOverlay, 'none'>,
): ActiveOverlay {
  return current === target ? 'none' : target;
}

/**
 * Returns the next or previous slide index with clean wrap-around.
 */
export function stepSlideIndex(
  current: number,
  delta: 1 | -1,
  total: number,
): number {
  if (total <= 0) return 0;
  return (current + delta + total) % total;
}

/**
 * Filters menu items for the selected category tab.
 */
export function filterMenuByCategory(
  items: CafeItem[],
  category: MenuCategoryId,
): CafeItem[] {
  return items.filter((item) => item.category === category);
}
