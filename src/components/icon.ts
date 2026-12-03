/* Shared props for lucide icons, so every icon has the same stroke and class.
 * Sizes by role: 16 inline with text, 20 inside buttons and tiles, 28 for the big story/play controls. */
export const icon = (size: 16 | 20 | 28 = 20) => ({ size, strokeWidth: 1.75, className: 'icon', 'aria-hidden': true }) as const;
