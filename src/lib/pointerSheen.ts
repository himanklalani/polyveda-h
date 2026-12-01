import type { PointerEvent } from 'react';

/**
 * Updates CSS pointer coordinates (`--mx`, `--my`) on interactive bento surfaces
 * so radial optical specular glints follow cursor movement at 120fps.
 */
export function handlePointerSheen(e: PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}
