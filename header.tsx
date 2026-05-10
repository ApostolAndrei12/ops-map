import { Logo } from './logo.js';
import styles from './header.module.css';

type HeaderProps = {
  pinCount: number;
  assignedCount: number;
  todaysCount: number;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
};

/**
 * Minimal top bar with the brand logo, sidebar toggle, and at-a-glance
 * counters. Logo is transparent (no white card) so it blends naturally
 * with the dark map.
 */
export function Header({ pinCount, assignedCount, todaysCount, sidebarOpen, onToggleSidebar }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button
          type="button"
          className={styles.toggleBtn}
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Ascunde panoul' : 'Arată panoul'}
          title={sidebarOpen ? 'Ascunde panoul' : 'Arată panoul'}
        >
          {sidebarOpen ? '◀' : '▶'}
        </button>
        <div className={styles.brand}>
          <Logo size="md" />
        </div>
      </div>

      <div className={styles.stats}>
        {todaysCount > 0 && (
          <div className={`${styles.stat} ${styles.statToday}`}>
            <span className={styles.statValue}>{todaysCount}</span>
            <span className={styles.statLabel}>AZI</span>
          </div>
        )}
        <div className={styles.stat}>
          <span className={styles.statValue}>{pinCount}</span>
          <span className={styles.statLabel}>PINS</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{assignedCount}</span>
          <span className={styles.statLabel}>ASIGNATE</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{pinCount - assignedCount}</span>
          <span className={styles.statLabel}>DESCHISE</span>
        </div>
      </div>
    </header>
  );
}
