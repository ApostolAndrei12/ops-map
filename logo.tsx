import styles from './logo.module.css';

type LogoProps = {
  size?: 'sm' | 'md' | 'lg';
};

/**
 * Iulian Cântar brand mark — text-only, transparent background, drawn in
 * the brand colors (dark grey "Iulian", brand green "Cântar", with the
 * "Hai să facem treabă" tagline underneath). Used in the header so the
 * logo blends with the dark map without a white card around it.
 */
export function Logo({ size = 'md' }: LogoProps) {
  return (
    <div className={`${styles.logo} ${styles[size]}`} aria-label="Iulian Cântar">
      <div className={styles.row}>
        <span className={styles.iulian}>Iulian</span>
        <span className={styles.cantar}>Cântar</span>
      </div>
      <div className={styles.tagline}>Hai să facem treabă</div>
    </div>
  );
}
