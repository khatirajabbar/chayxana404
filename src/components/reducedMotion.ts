// True when somebody asked their device for less movement.
export function prefersReducedMotion(): boolean {
  // The pretend browser of the tests has no matchMedia, which is why there is a question mark.
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}
