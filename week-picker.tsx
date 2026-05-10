import { useEffect, useRef, useState } from 'react';
import type { WeekInfo } from './use-week.js';
import { dateToISO, parseISO } from './use-week.js';
import styles from './week-picker.module.css';

type WeekPickerProps = {
  week: WeekInfo;
  onShift: (delta: number) => void;
  onSetDate: (d: Date) => void;
  onReset: () => void;
};

/**
 * Compact week-control popover anchored to a small settings button next to
 * the week label. Lets the user jump back/forward by week, pick any date,
 * or return to the auto-current-week mode.
 */
export function WeekPicker({ week, onShift, onSetDate, onReset }: WeekPickerProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);

  const onPick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const d = parseISO(e.target.value);
    if (d) onSetDate(d);
  };

  return (
    <div className={styles.wrap} ref={containerRef}>
      <button
        type="button"
        className={`${styles.settingsBtn} ${week.isManual ? styles.settingsBtnManual : ''}`}
        onClick={() => setOpen((s) => !s)}
        aria-label="Schimbă săptămâna"
        title="Schimbă săptămâna"
      >
        ⚙
      </button>

      {open && (
        <div className={styles.popover}>
          <div className={styles.row}>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => onShift(-1)}
              aria-label="Săptămâna anterioară"
            >
              ◀
            </button>
            <div className={styles.current}>
              <div className={styles.currentNum}>S{String(week.number).padStart(2, '0')}</div>
              <div className={styles.currentRange}>{week.rangeLabel}</div>
            </div>
            <button
              type="button"
              className={styles.navBtn}
              onClick={() => onShift(1)}
              aria-label="Săptămâna următoare"
            >
              ▶
            </button>
          </div>

          <label className={styles.label}>SAU ALEGE O DATĂ</label>
          <input
            type="date"
            className={styles.dateInput}
            value={dateToISO(week.monday)}
            onChange={onPick}
          />

          <button
            type="button"
            className={styles.resetBtn}
            onClick={onReset}
            disabled={!week.isManual}
            title={week.isManual ? 'Revino la săptămâna curentă' : 'Deja pe săptămâna curentă'}
          >
            ⌂ SĂPTĂMÂNA CURENTĂ
          </button>

          {week.isManual && (
            <div className={styles.manualTag}>📌 Săptămână fixată manual</div>
          )}
        </div>
      )}
    </div>
  );
}
