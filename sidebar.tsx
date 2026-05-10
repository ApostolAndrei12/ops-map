import type { Team } from './types.js';
import type { WeekInfo } from './use-week.js';
import { TeamIcon } from './team-icon.js';
import { WeekPicker } from './week-picker.js';
import styles from './sidebar.module.css';

type SidebarProps = {
  open: boolean;
  teams: Team[];
  hidden: Set<string>;
  pinCounts: Record<string, number>;
  onToggleHidden: (teamId: string) => void;
  onDragStart: (teamId: string) => void;
  onDragEnd: () => void;
  onClearWeek: () => void;
  onClose: () => void;
  week: WeekInfo;
  onShiftWeek: (delta: number) => void;
  onSetWeekDate: (d: Date) => void;
  onResetWeek: () => void;
};

/**
 * Floating left-side legend. Acts as the drag source for team assignments.
 * Slides off-screen when collapsed so the map fills the entire display.
 */
export function Sidebar({
  open,
  teams,
  hidden,
  pinCounts,
  onToggleHidden,
  onDragStart,
  onDragEnd,
  onClearWeek,
  onClose,
  week,
  onShiftWeek,
  onSetWeekDate,
  onResetWeek,
}: SidebarProps) {
  return (
    <aside className={`${styles.sidebar} ${open ? styles.sidebarOpen : styles.sidebarClosed}`}>
      <div className={styles.headerRow}>
        <div className={styles.weekBlock}>
          <div className={styles.weekTagRow}>
            <span className={styles.weekTag}>
              SĂPTĂMÂNA {week.number} · {week.year}
            </span>
            <WeekPicker
              week={week}
              onShift={onShiftWeek}
              onSetDate={onSetWeekDate}
              onReset={onResetWeek}
            />
          </div>
          <div className={styles.weekValue}>{week.rangeLabel}</div>
        </div>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Hide panel"
          title="Ascunde panoul — hartă pe tot ecranul"
        >
          ◀
        </button>
      </div>

      <div className={styles.sectionTitle}>ECHIPE</div>
      <div className={styles.teams}>
        {teams.map((team) => {
          const isHidden = hidden.has(team.id);
          const count = pinCounts[team.id] ?? 0;
          return (
            <div
              key={team.id}
              className={`${styles.team} ${isHidden ? styles.teamHidden : ''}`}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('text/team-id', team.id);
                e.dataTransfer.effectAllowed = 'move';
                onDragStart(team.id);
              }}
              onDragEnd={onDragEnd}
              title="Trage pe un pin pentru a-l asigna"
            >
              <TeamIcon team={team} size={42} />
              <span className={styles.teamName}>{team.name}</span>
              {count > 0 && (
                <span
                  className={styles.count}
                  style={{
                    backgroundColor: `${team.color}33`,
                    color: team.color,
                    borderColor: `${team.color}66`,
                  }}
                >
                  {count}
                </span>
              )}
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => onToggleHidden(team.id)}
                title={isHidden ? 'Arată echipa' : 'Ascunde echipa'}
                aria-label={isHidden ? 'Show team' : 'Hide team'}
              >
                {isHidden ? '○' : '●'}
              </button>
            </div>
          );
        })}
      </div>

      <div className={styles.footer}>
        <button type="button" className={styles.clearBtn} onClick={onClearWeek}>
          ⟲ ȘTERGE SĂPTĂMÂNA
        </button>
        <div className={styles.hint}>
          Click pe hartă → adaugă pin · Trage echipa → asignează
        </div>
      </div>
    </aside>
  );
}
