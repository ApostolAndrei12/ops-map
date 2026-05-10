/**
 * Per-team SVG icons. Every team gets a UNIQUE silhouette and color accents
 * inside the icon — not just a different background color — so two teams
 * are instantly distinguishable even at small sizes (44×44) on a 65" wall map.
 *
 * All icons use a 64×40 viewBox (wider than tall, vehicle-style) so the
 * silhouette has room to breathe. Drawn in dark with light highlights so
 * they pop on the colored team disc behind them.
 */

const DARK = '#04130b';
const LIGHT = '#f0faf3';
const GLASS = 'rgba(255,255,255,0.55)';
const HEAD = '#fcd34d';
const TAIL = '#ef4444';

/* ─────────────── TEHNIC 1 — Compact service VAN with roof rack ─────────────── */
const TEHNIC_1 = `
<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="32" cy="35" rx="26" ry="2" fill="rgba(0,0,0,0.25)"/>
  <!-- van body: tall box -->
  <path d="M4 12 Q4 8 8 8 L46 8 Q52 8 54 12 L60 18 L60 28 Q60 32 56 32 L8 32 Q4 32 4 28 Z"
        fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <rect x="6" y="20" width="42" height="1.2" fill="${LIGHT}" opacity="0.18"/>
  <rect x="10" y="11" width="14" height="7" rx="1.2" fill="${GLASS}"/>
  <line x1="17" y1="11" x2="17" y2="18" stroke="${DARK}" stroke-width="0.8"/>
  <path d="M30 11 L46 11 L52 17 L30 17 Z" fill="${GLASS}"/>
  <!-- ladder rack on roof (signature) -->
  <line x1="10" y1="8" x2="10" y2="5" stroke="${DARK}" stroke-width="1.2" stroke-linecap="round"/>
  <line x1="44" y1="8" x2="44" y2="5" stroke="${DARK}" stroke-width="1.2" stroke-linecap="round"/>
  <rect x="9" y="4" width="36" height="1.6" rx="0.5" fill="${DARK}"/>
  <line x1="14" y1="5" x2="14" y2="3" stroke="${DARK}" stroke-width="0.8"/>
  <line x1="22" y1="5" x2="22" y2="3" stroke="${DARK}" stroke-width="0.8"/>
  <line x1="30" y1="5" x2="30" y2="3" stroke="${DARK}" stroke-width="0.8"/>
  <line x1="38" y1="5" x2="38" y2="3" stroke="${DARK}" stroke-width="0.8"/>
  <rect x="56" y="22" width="3" height="3" rx="0.5" fill="${HEAD}"/>
  <rect x="58" y="26" width="2" height="1" fill="${LIGHT}" opacity="0.4"/>
  <circle cx="14" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="14" cy="32" r="1.6" fill="${LIGHT}"/>
  <circle cx="50" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="50" cy="32" r="1.6" fill="${LIGHT}"/>
</svg>`;

/* ─────────────── TEHNIC 2 — PICKUP truck with toolbox in bed ─────────────── */
const TEHNIC_2 = `
<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="32" cy="35" rx="26" ry="2" fill="rgba(0,0,0,0.25)"/>
  <!-- bed (low rectangle on left) -->
  <path d="M4 22 L4 30 Q4 32 6 32 L34 32 L34 18 L6 18 Q4 18 4 22 Z"
        fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <!-- toolbox in the bed -->
  <rect x="6" y="13" width="11" height="6" rx="0.6" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.5"/>
  <rect x="7.5" y="15.5" width="8" height="1" fill="${LIGHT}" opacity="0.5"/>
  <circle cx="14.5" cy="16" r="0.6" fill="${HEAD}"/>
  <line x1="6" y1="20" x2="34" y2="20" stroke="${LIGHT}" stroke-width="0.4" opacity="0.4"/>
  <!-- cab (taller, rounded on right) -->
  <path d="M34 10 Q36 8 40 8 L52 8 Q56 8 58 12 L62 22 L62 30 Q62 32 60 32 L34 32 Z"
        fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <path d="M38 10 L52 10 L57 18 L38 18 Z" fill="${GLASS}"/>
  <rect x="42" y="22" width="3" height="0.8" fill="${LIGHT}" opacity="0.5"/>
  <rect x="58" y="22" width="3" height="3" rx="0.5" fill="${HEAD}"/>
  <!-- chunkier off-road wheels -->
  <circle cx="14" cy="32" r="5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.6"/>
  <circle cx="14" cy="32" r="1.8" fill="${LIGHT}"/>
  <circle cx="14" cy="32" r="3.2" fill="none" stroke="${LIGHT}" stroke-width="0.4" opacity="0.5"/>
  <circle cx="52" cy="32" r="5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.6"/>
  <circle cx="52" cy="32" r="1.8" fill="${LIGHT}"/>
  <circle cx="52" cy="32" r="3.2" fill="none" stroke="${LIGHT}" stroke-width="0.4" opacity="0.5"/>
</svg>`;

/* ─────────────── METRON — Box truck with GAUGE / METER on side ─────────────── */
const METRON = `
<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="32" cy="35" rx="26" ry="2" fill="rgba(0,0,0,0.25)"/>
  <rect x="4" y="6" width="38" height="26" rx="1.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <!-- gauge dial (signature) -->
  <circle cx="14" cy="19" r="6" fill="#0d2a1c" stroke="${LIGHT}" stroke-width="1"/>
  <circle cx="14" cy="19" r="6" fill="none" stroke="${HEAD}" stroke-width="1" stroke-dasharray="0.8 1.5" opacity="0.7"/>
  <line x1="14" y1="19" x2="14" y2="14.5" stroke="${LIGHT}" stroke-width="1.1" stroke-linecap="round"/>
  <line x1="14" y1="19" x2="17.5" y2="21.5" stroke="${HEAD}" stroke-width="1.4" stroke-linecap="round"/>
  <circle cx="14" cy="19" r="1" fill="${LIGHT}"/>
  <line x1="24" y1="10" x2="24" y2="28" stroke="${LIGHT}" stroke-width="0.4" opacity="0.3"/>
  <line x1="32" y1="10" x2="32" y2="28" stroke="${LIGHT}" stroke-width="0.4" opacity="0.3"/>
  <text x="36" y="22" font-family="Inter, sans-serif" font-size="6" font-weight="900" fill="${LIGHT}" opacity="0.5">M</text>
  <path d="M42 14 L52 14 L60 22 L60 30 Q60 32 58 32 L42 32 Z" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <rect x="44" y="16" width="11" height="5" rx="0.5" fill="${GLASS}"/>
  <rect x="58" y="24" width="2.5" height="3" rx="0.4" fill="${HEAD}"/>
  <circle cx="13" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="13" cy="32" r="1.6" fill="${LIGHT}"/>
  <circle cx="48" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="48" cy="32" r="1.6" fill="${LIGHT}"/>
</svg>`;

/* ─────────────── METROREAL — TANKER (cylindrical) truck ─────────────── */
const METROREAL = `
<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="32" cy="35" rx="26" ry="2" fill="rgba(0,0,0,0.25)"/>
  <rect x="4" y="28" width="40" height="3" fill="${DARK}"/>
  <rect x="4" y="11" width="40" height="18" rx="9" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <ellipse cx="4" cy="20" rx="2" ry="9" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <ellipse cx="44" cy="20" rx="2" ry="9" fill="#0d2a1c" stroke="${LIGHT}" stroke-width="0.6"/>
  <circle cx="22" cy="11" r="2.4" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <circle cx="22" cy="11" r="0.8" fill="${HEAD}"/>
  <line x1="14" y1="11.5" x2="14" y2="28.5" stroke="${LIGHT}" stroke-width="0.5" opacity="0.5"/>
  <line x1="30" y1="11.5" x2="30" y2="28.5" stroke="${LIGHT}" stroke-width="0.5" opacity="0.5"/>
  <path d="M37 17 Q35 19 35 21 Q35 23 37 23 Q39 23 39 21 Q39 19 37 17 Z" fill="${LIGHT}" opacity="0.45"/>
  <path d="M44 14 L52 14 L60 22 L60 30 Q60 32 58 32 L44 32 Z" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <rect x="46" y="16" width="11" height="5" rx="0.5" fill="${GLASS}"/>
  <rect x="58" y="24" width="2.5" height="3" rx="0.4" fill="${HEAD}"/>
  <circle cx="11" cy="32" r="4.2" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.4"/>
  <circle cx="11" cy="32" r="1.4" fill="${LIGHT}"/>
  <circle cx="20" cy="32" r="4.2" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.4"/>
  <circle cx="20" cy="32" r="1.4" fill="${LIGHT}"/>
  <circle cx="50" cy="32" r="4.2" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.4"/>
  <circle cx="50" cy="32" r="1.4" fill="${LIGHT}"/>
</svg>`;

/* ─────────────── METROSENZOR — Flatbed + tall ANTENNA mast ─────────────── */
const METROSENZOR = `
<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="32" cy="35" rx="26" ry="2" fill="rgba(0,0,0,0.25)"/>
  <rect x="4" y="20" width="40" height="11" rx="1" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <rect x="6" y="14" width="14" height="8" rx="0.6" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.5"/>
  <rect x="7" y="15.5" width="12" height="0.8" fill="${LIGHT}" opacity="0.4"/>
  <!-- TALL antenna mast (signature) -->
  <line x1="13" y1="14" x2="13" y2="2" stroke="${DARK}" stroke-width="1.6" stroke-linecap="round"/>
  <line x1="9" y1="6" x2="17" y2="6" stroke="${DARK}" stroke-width="1.2" stroke-linecap="round"/>
  <line x1="10" y1="9" x2="16" y2="9" stroke="${DARK}" stroke-width="1.2" stroke-linecap="round"/>
  <circle cx="13" cy="2" r="1.8" fill="${HEAD}"/>
  <path d="M19 2 Q22 5 19 8" stroke="${LIGHT}" stroke-width="0.9" fill="none" stroke-linecap="round" opacity="0.7"/>
  <path d="M22 2 Q26 5 22 8" stroke="${LIGHT}" stroke-width="0.7" fill="none" stroke-linecap="round" opacity="0.5"/>
  <path d="M7 2 Q4 5 7 8" stroke="${LIGHT}" stroke-width="0.9" fill="none" stroke-linecap="round" opacity="0.7"/>
  <path d="M44 14 L52 14 L60 22 L60 30 Q60 32 58 32 L44 32 Z" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <rect x="46" y="16" width="11" height="5" rx="0.5" fill="${GLASS}"/>
  <rect x="58" y="24" width="2.5" height="3" rx="0.4" fill="${HEAD}"/>
  <circle cx="14" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="14" cy="32" r="1.6" fill="${LIGHT}"/>
  <circle cx="50" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="50" cy="32" r="1.6" fill="${LIGHT}"/>
</svg>`;

/* ─────────────── ADRIAN PAVEL — Box truck with chevron stripes (workshop on wheels) ─────────────── */
const ADRIAN_PAVEL = `
<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="32" cy="35" rx="26" ry="2" fill="rgba(0,0,0,0.25)"/>
  <!-- big box body -->
  <rect x="3" y="7" width="36" height="25" rx="1.2" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <!-- chevron warning stripes (signature) -->
  <path d="M5 22 L11 16 L13 16 L7 22 Z" fill="${HEAD}"/>
  <path d="M9 22 L15 16 L17 16 L11 22 Z" fill="${LIGHT}" opacity="0.85"/>
  <path d="M13 22 L19 16 L21 16 L15 22 Z" fill="${HEAD}"/>
  <path d="M17 22 L23 16 L25 16 L19 22 Z" fill="${LIGHT}" opacity="0.85"/>
  <!-- side window panel -->
  <rect x="27" y="10" width="10" height="5" rx="0.6" fill="${GLASS}"/>
  <!-- toolbox handle on roof -->
  <rect x="15" y="5" width="12" height="2" rx="0.6" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.4"/>
  <line x1="21" y1="5" x2="21" y2="3.5" stroke="${DARK}" stroke-width="1"/>
  <!-- cab on right -->
  <path d="M39 13 L50 13 L60 22 L60 30 Q60 32 58 32 L39 32 Z" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <rect x="41" y="15" width="11" height="5" rx="0.5" fill="${GLASS}"/>
  <rect x="58" y="23" width="2.5" height="3" rx="0.4" fill="${HEAD}"/>
  <!-- wheels -->
  <circle cx="12" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="12" cy="32" r="1.6" fill="${LIGHT}"/>
  <circle cx="48" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="48" cy="32" r="1.6" fill="${LIGHT}"/>
</svg>`;

/* ─────────────── ZOLI — Long-nose CAB-TRACTOR with trailer ─────────────── */
const ZOLI = `
<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="32" cy="35" rx="28" ry="2" fill="rgba(0,0,0,0.25)"/>
  <rect x="2" y="10" width="28" height="22" rx="1" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <rect x="2" y="18" width="28" height="2.5" fill="${HEAD}"/>
  <rect x="2" y="22" width="28" height="0.8" fill="${LIGHT}" opacity="0.3"/>
  <rect x="30" y="24" width="4" height="2" fill="${DARK}"/>
  <!-- long-bonnet cab -->
  <path d="M34 14 L40 14 L42 8 Q43 6 46 6 L52 6 Q56 6 57 10 L62 24 L62 30 Q62 32 60 32 L34 32 Z"
        fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <path d="M40 14 L42 9 L48 9 L48 14 Z" fill="${GLASS}"/>
  <path d="M48 9 L54 9 L57 14 L48 14 Z" fill="${GLASS}"/>
  <line x1="48" y1="14" x2="58" y2="22" stroke="${LIGHT}" stroke-width="0.4" opacity="0.5"/>
  <rect x="36" y="22" width="2.5" height="0.8" fill="${LIGHT}" opacity="0.5"/>
  <!-- exhaust stack (signature) -->
  <rect x="36" y="2" width="1.6" height="10" rx="0.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="0.4"/>
  <circle cx="36.8" cy="2" r="0.8" fill="${LIGHT}" opacity="0.7"/>
  <rect x="59" y="22" width="3" height="3" rx="0.5" fill="${HEAD}"/>
  <circle cx="9" cy="32" r="4.2" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.4"/>
  <circle cx="9" cy="32" r="1.4" fill="${LIGHT}"/>
  <circle cx="22" cy="32" r="4.2" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.4"/>
  <circle cx="22" cy="32" r="1.4" fill="${LIGHT}"/>
  <circle cx="50" cy="32" r="4.2" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.4"/>
  <circle cx="50" cy="32" r="1.4" fill="${LIGHT}"/>
</svg>`;

/* ─────────────── MARIUS CIOACLĂ — SUV with roof rack & light bar ─────────────── */
const MARIUS = `
<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="32" cy="35" rx="24" ry="2" fill="rgba(0,0,0,0.25)"/>
  <path d="M4 22 L6 16 Q8 12 14 12 L50 12 Q56 12 58 16 L60 22 L60 30 Q60 32 58 32 L6 32 Q4 32 4 30 Z"
        fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <path d="M14 12 L18 6 Q19 5 20 5 L44 5 Q45 5 46 6 L50 12 Z"
        fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <rect x="18" y="3" width="28" height="1.2" rx="0.4" fill="${DARK}"/>
  <line x1="22" y1="5" x2="22" y2="3" stroke="${DARK}" stroke-width="1" stroke-linecap="round"/>
  <line x1="32" y1="5" x2="32" y2="3" stroke="${DARK}" stroke-width="1" stroke-linecap="round"/>
  <line x1="42" y1="5" x2="42" y2="3" stroke="${DARK}" stroke-width="1" stroke-linecap="round"/>
  <path d="M16 10 L20 6 L31 6 L31 10 Z" fill="${GLASS}"/>
  <path d="M33 6 L44 6 L48 10 L33 10 Z" fill="${GLASS}"/>
  <line x1="32" y1="6" x2="32" y2="10" stroke="${DARK}" stroke-width="0.8"/>
  <line x1="32" y1="13" x2="32" y2="22" stroke="${LIGHT}" stroke-width="0.4" opacity="0.4"/>
  <rect x="22" y="3" width="20" height="0.8" fill="${LIGHT}" opacity="0.55"/>
  <rect x="58" y="20" width="2.5" height="6" rx="0.5" fill="${LIGHT}" opacity="0.4"/>
  <rect x="59" y="22" width="2.5" height="2.5" rx="0.4" fill="${HEAD}"/>
  <circle cx="15" cy="32" r="5.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.6"/>
  <circle cx="15" cy="32" r="2.2" fill="${LIGHT}"/>
  <circle cx="49" cy="32" r="5.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.6"/>
  <circle cx="49" cy="32" r="2.2" fill="${LIGHT}"/>
</svg>`;

/* ─────────────── SECU ION — Sleek sedan ─────────────── */
const SECU = `
<svg viewBox="0 0 64 40" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="32" cy="35" rx="24" ry="2" fill="rgba(0,0,0,0.25)"/>
  <path d="M4 28 Q4 22 8 20 L14 20 Q18 14 22 13 L42 13 Q48 13 52 20 L58 22 Q60 24 60 28 L60 30 Q60 32 58 32 L6 32 Q4 32 4 30 Z"
        fill="${DARK}" stroke="${LIGHT}" stroke-width="0.6"/>
  <path d="M14 19 L20 14 L32 14 L32 19 Z" fill="${GLASS}"/>
  <path d="M32 14 L42 14 L48 19 L32 19 Z" fill="${GLASS}"/>
  <line x1="32" y1="14" x2="32" y2="19" stroke="${DARK}" stroke-width="0.8"/>
  <line x1="32" y1="20" x2="32" y2="29" stroke="${LIGHT}" stroke-width="0.4" opacity="0.45"/>
  <rect x="24" y="23" width="3" height="0.8" rx="0.3" fill="${LIGHT}" opacity="0.55"/>
  <rect x="36" y="23" width="3" height="0.8" rx="0.3" fill="${LIGHT}" opacity="0.55"/>
  <rect x="6" y="28" width="52" height="0.6" fill="${LIGHT}" opacity="0.25"/>
  <rect x="56" y="22" width="3.5" height="2.5" rx="1" fill="${HEAD}"/>
  <rect x="55" y="26" width="4" height="0.8" fill="${LIGHT}" opacity="0.4"/>
  <rect x="5" y="22" width="2" height="2.5" rx="0.5" fill="${TAIL}" opacity="0.7"/>
  <circle cx="15" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="15" cy="32" r="2.2" fill="${LIGHT}"/>
  <circle cx="15" cy="32" r="1" fill="${DARK}"/>
  <circle cx="49" cy="32" r="4.5" fill="${DARK}" stroke="${LIGHT}" stroke-width="1.5"/>
  <circle cx="49" cy="32" r="2.2" fill="${LIGHT}"/>
  <circle cx="49" cy="32" r="1" fill="${DARK}"/>
</svg>`;

/** Map team id → unique SVG markup. Falls back to the SECU sedan. */
export function svgForTeam(teamId: string): string {
  switch (teamId) {
    case 'tehnic-1':
      return TEHNIC_1;
    case 'tehnic-2':
      return TEHNIC_2;
    case 'metron':
      return METRON;
    case 'metroreal':
      return METROREAL;
    case 'metrosenzor':
      return METROSENZOR;
    case 'zoli':
      return ZOLI;
    case 'adrian-pavel':
      return ADRIAN_PAVEL;
    case 'marius-cioacla':
      return MARIUS;
    case 'secu-ion':
      return SECU;
    default:
      return SECU;
  }
}
