import type { Team } from './types.js';

/**
 * Fixed roster of operational teams with base locations across Romania.
 * Each team has its own vehicle icon (van/truck/car), a unique badge
 * abbreviation and a high-contrast color used on the dark map.
 *
 * Teams that share a city are given DISTINCT lat/lng so their icons
 * never overlap — T1 slightly south of T2, MS slightly south of MC.
 */
export const TEAMS: Team[] = [
  {
    id: 'tehnic-1',
    name: 'TEHNIC 1',
    badge: 'T1',
    color: '#22c55e',
    vehicle: 'van',
    // Roman, Neamț — southern position
    base: { label: 'Roman, Neamț', lat: 46.9056, lng: 26.9277 },
  },
  {
    id: 'tehnic-2',
    name: 'TEHNIC 2',
    badge: 'T2',
    color: '#a3e635',
    vehicle: 'van',
    // Roman, Neamț — northern position (0.06° above T1 ≈ ~6 km apart on map)
    base: { label: 'Roman, Neamț', lat: 46.9656, lng: 26.9277 },
  },
  {
    id: 'metron',
    name: 'METRON',
    badge: 'M',
    color: '#3b82f6',
    vehicle: 'truck',
    base: { label: 'Focșani', lat: 45.6966, lng: 27.1857 },
  },
  {
    id: 'metroreal',
    name: 'METROREAL',
    badge: 'MR',
    color: '#f97316',
    vehicle: 'truck',
    base: { label: 'Dolj', lat: 44.3175, lng: 23.7949 },
  },
  {
    id: 'metrosenzor',
    name: 'METROSENZOR',
    badge: 'MS',
    color: '#a855f7',
    vehicle: 'truck',
    // Constanța — southern interior position, inside county polygon
    base: { label: 'Constanța', lat: 44.10, lng: 28.38 },
  },
  {
    id: 'zoli',
    name: 'ZOLI',
    badge: 'Z',
    color: '#ec4899',
    vehicle: 'truck',
    base: { label: 'Baia Mare, Maramureș', lat: 47.6573, lng: 23.5797 },
  },
  {
    id: 'adrian-pavel',
    name: 'ADRIAN PAVEL',
    badge: 'AP',
    color: '#14b8a6',
    vehicle: 'truck',
    base: { label: 'Arad', lat: 46.1866, lng: 21.3123 },
  },
  {
    id: 'marius-cioacla',
    name: 'MARIUS CIOACLĂ',
    badge: 'MC',
    color: '#06b6d4',
    vehicle: 'car',
    // Constanța — northern interior position (0.22° above MS), inside county
    base: { label: 'Constanța', lat: 44.32, lng: 28.38 },
  },
  {
    id: 'secu-ion',
    name: 'SECU ION',
    badge: 'SI',
    color: '#eab308',
    vehicle: 'car',
    base: { label: 'Slatina, Olt', lat: 44.4268, lng: 24.3692 },
  },
];

/**
 * Look up a team by id, returning undefined if not found.
 */
export function getTeam(teamId: string | null): Team | undefined {
  if (!teamId) return undefined;
  return TEAMS.find((t) => t.id === teamId);
}
