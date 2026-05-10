import type { Team } from './types.js';
import { svgForTeam } from './team-icons.js';
import styles from './team-icon.module.css';

type TeamIconProps = {
  team: Team;
  size?: number;
};

/**
 * Visual identity of a team — vehicle silhouette inside a colored badge,
 * with a small abbreviation chip in the corner so two teams sharing a
 * vehicle (e.g. TEHNIC 1 + TEHNIC 2) stay instantly distinguishable.
 *
 * Used in the sidebar legend and anywhere we need to show "this is team X"
 * outside the Leaflet layer.
 */
export function TeamIcon({ team, size = 44 }: TeamIconProps) {
  return (
    <div
      className={styles.icon}
      style={{
        width: size,
        height: size,
        background: team.color,
        boxShadow: `0 0 14px ${team.color}88`,
      }}
    >
      <div
        className={styles.svg}
        // Vehicle SVG is colored dark and overlaid on the team color.
        dangerouslySetInnerHTML={{ __html: svgForTeam(team.id) }}
      />
      <span className={styles.badge}>{team.badge}</span>
    </div>
  );
}
