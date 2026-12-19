import { themeWipe } from "./motion-kit.js";

/**
 * The dark-mode wipe from the dostal-tools motion kit: the new theme spreads from the toggle like ink.
 * `apply` must change the theme synchronously (the transition snapshots before and after it).
 * Without View Transitions (Firefox), under prefers-reduced-motion, or with <html data-motion="reduce">,
 * `apply` runs and the theme simply changes. `from` is the click event: a pointer click starts the wipe
 * at the pointer, a keyboard activation starts it at the control's centre.
 */
export function runThemeWipe(
  apply: () => void,
  from?: { clientX?: number; clientY?: number; currentTarget?: EventTarget | null },
): void {
  void themeWipe(apply, { from });
}
