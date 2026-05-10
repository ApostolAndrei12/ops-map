import { useEffect, useRef, useState } from 'react';
import type { Pin, PinType } from './types.js';
import styles from './pin-form.module.css';

type PinFormProps = {
  /** Initial values when editing an existing pin. */
  initial?: Pin;
  lat: number;
  lng: number;
  mode?: 'create' | 'edit';
  /** Mon–Sun range used for the day quick-select chips. */
  weekRange: { monday: Date; sunday: Date };
  onCancel: () => void;
  onSubmit: (data: { title: string; type: PinType; note: string; day: string; time: string }) => void;
};

const DOW_RO = ['Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm', 'Dum'];

/** Format a Date as ISO YYYY-MM-DD in local time. */
function toISO(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const TYPES: PinType[] = [
  'Installation',
  'Service',
  'Metrological Verification',
  'Constatare',
  'Legat cablul',
  'Alta interventie',
];

const TYPE_LABELS_RO: Record<PinType, string> = {
  Installation: 'Montaj',
  Service: 'Service',
  'Metrological Verification': 'VM/Calibrare',
  Constatare: 'Constatare',
  'Legat cablul': 'Legat cablul',
  'Alta interventie': 'Altă intervenție',
};

/**
 * Modal form for creating or editing a pin. Captures title, type, day,
 * time and optional note — everything you need to plan a job for the week.
 */
export function PinForm({ initial, lat, lng, mode = 'create', weekRange, onCancel, onSubmit }: PinFormProps) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [type, setType] = useState<PinType>(initial?.type ?? 'Service');
  const [note, setNote] = useState(initial?.note ?? '');
  const [day, setDay] = useState(initial?.day ?? '');
  const [time, setTime] = useState(initial?.time ?? '');
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  const submit = () => {
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      type,
      note: note.trim(),
      day,
      time,
    });
  };

  return (
    <div className={styles.backdrop} onClick={onCancel}>
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <div className={styles.title}>{mode === 'edit' ? 'EDITEAZĂ PIN' : 'PIN NOU'}</div>
        <div className={styles.coords}>
          {lat.toFixed(4)}°N · {lng.toFixed(4)}°E
        </div>

        <label className={styles.label}>TITLU</label>
        <input
          ref={titleRef}
          className={styles.input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder=""
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) submit();
            if (e.key === 'Escape') onCancel();
          }}
        />

        <label className={styles.label}>TIP</label>
        <div className={styles.typeGrid}>
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              className={`${styles.typeBtn} ${t === type ? styles.typeBtnActive : ''}`}
              onClick={() => setType(t)}
            >
              {TYPE_LABELS_RO[t]}
            </button>
          ))}
        </div>

        <label className={styles.label}>ZIUA</label>
        <div className={styles.dayChips}>
          {Array.from({ length: 7 }).map((_, idx) => {
            const d = new Date(weekRange.monday);
            d.setDate(weekRange.monday.getDate() + idx);
            const iso = toISO(d);
            const active = day === iso;
            return (
              <button
                key={iso}
                type="button"
                className={`${styles.dayChip} ${active ? styles.dayChipActive : ''}`}
                onClick={() => setDay(active ? '' : iso)}
              >
                <span className={styles.dayChipDow}>{DOW_RO[idx]}</span>
                <span className={styles.dayChipNum}>{d.getDate()}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.row}>
          <div className={styles.col}>
            <label className={styles.label}>SAU ALTĂ DATĂ</label>
            <input
              className={styles.input}
              type="date"
              value={day}
              onChange={(e) => setDay(e.target.value)}
            />
          </div>
          <div className={styles.col}>
            <label className={styles.label}>ORA</label>
            <input
              className={styles.input}
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>

        <label className={styles.label}>NOTĂ (opțional)</label>
        <textarea
          className={styles.textarea}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Detalii, persoană contact, instrucțiuni…"
          rows={3}
        />

        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={onCancel}>
            ANULEAZĂ
          </button>
          <button
            type="button"
            className={styles.createBtn}
            onClick={submit}
            disabled={!title.trim()}
          >
            {mode === 'edit' ? 'SALVEAZĂ' : 'ADAUGĂ PIN'}
          </button>
        </div>
      </div>
    </div>
  );
}
