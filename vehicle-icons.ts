import type { Vehicle } from './types.js';

/**
 * SVG markup for each vehicle type used on team base markers and team
 * legend dots. Drawn against a colored background — the SVG itself is
 * painted in dark to read clearly on any team color.
 */

const VAN_SVG = `
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="3" y="9" width="18" height="11" rx="1.5" fill="#04130b"/>
  <path d="M21 12h4l4 4v4H21z" fill="#04130b"/>
  <rect x="22" y="13" width="5" height="3.4" rx="0.5" fill="#22c55e" opacity="0.7"/>
  <rect x="6" y="11" width="6" height="4" rx="0.5" fill="#22c55e" opacity="0.7"/>
  <rect x="13" y="11" width="6" height="4" rx="0.5" fill="#22c55e" opacity="0.7"/>
  <circle cx="9" cy="22" r="2.6" fill="#04130b" stroke="#fff" stroke-width="1.4"/>
  <circle cx="24" cy="22" r="2.6" fill="#04130b" stroke="#fff" stroke-width="1.4"/>
</svg>`;

const TRUCK_SVG = `
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="2" y="8" width="16" height="13" rx="1" fill="#04130b"/>
  <path d="M18 13h6l4 4v4H18z" fill="#04130b"/>
  <rect x="20" y="14.5" width="6" height="3" rx="0.4" fill="#22c55e" opacity="0.7"/>
  <rect x="4" y="10" width="12" height="2" fill="#22c55e" opacity="0.55"/>
  <circle cx="8" cy="23" r="2.8" fill="#04130b" stroke="#fff" stroke-width="1.5"/>
  <circle cx="24" cy="23" r="2.8" fill="#04130b" stroke="#fff" stroke-width="1.5"/>
</svg>`;

const CAR_SVG = `
<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M5 19l2-6.2A2.5 2.5 0 0 1 9.4 11h13.2a2.5 2.5 0 0 1 2.4 1.8L27 19v3H5v-3z" fill="#04130b"/>
  <path d="M9 13h14l1.4 4H7.6L9 13z" fill="#22c55e" opacity="0.55"/>
  <circle cx="10" cy="22" r="2.5" fill="#04130b" stroke="#fff" stroke-width="1.4"/>
  <circle cx="22" cy="22" r="2.5" fill="#04130b" stroke="#fff" stroke-width="1.4"/>
</svg>`;

/**
 * Returns the SVG string for a given vehicle type. Defaults to car.
 */
export function svgForVehicle(vehicle: Vehicle): string {
  switch (vehicle) {
    case 'van':
      return VAN_SVG;
    case 'truck':
      return TRUCK_SVG;
    case 'car':
    default:
      return CAR_SVG;
  }
}
