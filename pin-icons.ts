import type { PinType } from './types.js';

/**
 * SVG path strings for each pin type, normalised to a 24x24 viewBox.
 * Drawn in white with currentColor as stroke so the pin's team color
 * (set via background) provides the badge color.
 */
const TRUCK_SVG = `
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M2 7h11v8H2z" fill="#fff"/>
  <path d="M13 10h4l3 3v2h-7z" fill="#fff"/>
  <circle cx="6" cy="17" r="2" fill="#0a100c" stroke="#fff" stroke-width="1.4"/>
  <circle cx="17" cy="17" r="2" fill="#0a100c" stroke="#fff" stroke-width="1.4"/>
</svg>`;

const CAR_SVG = `
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M4 14l1.5-4.5A2 2 0 0 1 7.4 8h9.2a2 2 0 0 1 1.9 1.5L20 14v3H4v-3z" fill="#fff"/>
  <circle cx="7.5" cy="17" r="1.8" fill="#0a100c" stroke="#fff" stroke-width="1.2"/>
  <circle cx="16.5" cy="17" r="1.8" fill="#0a100c" stroke="#fff" stroke-width="1.2"/>
</svg>`;

const WRENCH_SVG = `
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2 2.5-2.5z" fill="#fff" stroke="#0a100c" stroke-width="0.8" stroke-linejoin="round"/>
</svg>`;

const STAR_SVG = `
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M12 3l2.5 5.6 6.1.7-4.6 4.2 1.3 6L12 16.7 6.7 19.5l1.3-6L3.4 9.3l6.1-.7L12 3z" fill="#fff" stroke="#0a100c" stroke-width="0.8" stroke-linejoin="round"/>
</svg>`;

// Eye icon — for Constatare (inspection/observation)
const EYE_SVG = `
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" stroke="#fff" stroke-width="2" fill="none"/>
  <circle cx="12" cy="12" r="3" fill="#fff"/>
</svg>`;

// Cable / plug icon — for Legat cablul
const CABLE_SVG = `
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M8 3v4M16 3v4M8 7h8v3a4 4 0 0 1-8 0V7z" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <line x1="12" y1="14" x2="12" y2="21" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
</svg>`;

// Lightning bolt — Alta intervenție (urgent/misc task)
const BOLT_SVG = `
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M13 2L4.5 13.5H11L10 22L20 10H13.5L13 2z" fill="#fff" stroke="#0a100c" stroke-width="0.8" stroke-linejoin="round"/>
</svg>`;

export function svgForType(type: PinType): string {
  switch (type) {
    case 'Metrological Verification':
      return TRUCK_SVG;
    case 'Service':
      return CAR_SVG;
    case 'Installation':
      return WRENCH_SVG;
    case 'Constatare':
      return EYE_SVG;
    case 'Legat cablul':
      return CABLE_SVG;
    case 'Alta interventie':
      return BOLT_SVG;
    default:
      return CAR_SVG;
  }
}
