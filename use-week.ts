import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'iuliancantar.ops-map.week-override.v1';

/**
 * Week info exposed to the UI: ISO week number, year, and the
 * Monday→Sunday date range as a localised label (e.g. "12 – 18 Mai").
 */
export type WeekInfo = {
  number: number;
  year: number;
  /** Short label "Wxx · YYYY" for compact spaces. */
  shortLabel: string;
  /** Date-range label "12 – 18 Mai". */
  rangeLabel: string;
  /** Monday of the current week (local time). */
  monday: Date;
  /** Sunday of the current week (local time). */
  sunday: Date;
  /** True when an explicit week override is active (not auto from clock). */
  isManual: boolean;
};

/**
 * Compute ISO week info for a given date — week 1 is the week containing
 * the first Thursday of the year (ISO 8601).
 */
export function getWeekInfo(d: Date = new Date(), isManual = false): WeekInfo {
  const target = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = target.getUTCDay() || 7;

  // Monday + Sunday in local time, for display.
  const local = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const localDow = local.getDay() || 7;
  const monday = new Date(local);
  monday.setDate(local.getDate() - (localDow - 1));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  target.setUTCDate(target.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil(((+target - +yearStart) / 86400000 + 1) / 7);

  const monthFmt = new Intl.DateTimeFormat('ro-RO', { month: 'short' });
  const sameMonth = monday.getMonth() === sunday.getMonth();
  const rangeLabel = sameMonth
    ? `${monday.getDate()} – ${sunday.getDate()} ${monthFmt.format(sunday)}`
    : `${monday.getDate()} ${monthFmt.format(monday)} – ${sunday.getDate()} ${monthFmt.format(sunday)}`;

  return {
    number: weekNo,
    year: target.getUTCFullYear(),
    shortLabel: `S${String(weekNo).padStart(2, '0')} · ${target.getUTCFullYear()}`,
    rangeLabel,
    monday,
    sunday,
    isManual,
  };
}

/** Format a Date as ISO YYYY-MM-DD in local time, suitable for <input type="date">. */
export function dateToISO(d: Date): string {
  const yr = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const dy = String(d.getDate()).padStart(2, '0');
  return `${yr}-${m}-${dy}`;
}

/** Parse an ISO YYYY-MM-DD into a local-time Date at noon (avoids DST edge cases). */
export function parseISO(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
}

function loadOverride(): Date | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return parseISO(raw);
  } catch {
    return null;
  }
}

function saveOverride(d: Date | null) {
  if (typeof window === 'undefined') return;
  try {
    if (d) window.localStorage.setItem(STORAGE_KEY, dateToISO(d));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/**
 * React hook returning the active week info plus controls to override it.
 *
 * - Auto mode: recomputes every minute / on focus so a TV left running for
 *   days always shows the current week.
 * - Manual mode: when the user picks a specific week, it's persisted to
 *   localStorage and stays until cleared.
 */
export function useWeek() {
  const [override, setOverrideState] = useState<Date | null>(null);
  const [tick, setTick] = useState(0);

  // Load persisted override once on mount.
  useEffect(() => {
    setOverrideState(loadOverride());
  }, []);

  // Auto-tick when in auto mode so date changes (midnight rollover) update.
  useEffect(() => {
    if (override) return;
    const interval = window.setInterval(() => setTick((t) => t + 1), 60_000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') setTick((t) => t + 1);
    };
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
    };
  }, [override]);

  // `tick` is referenced so the auto-mode re-renders every minute.
  void tick;
  const info = override
    ? getWeekInfo(override, true)
    : getWeekInfo(new Date(), false);

  /** Set the active week to whichever week contains the given date. */
  const setOverride = useCallback((d: Date) => {
    setOverrideState(d);
    saveOverride(d);
  }, []);

  /** Clear the override and return to auto (current real-time week). */
  const clearOverride = useCallback(() => {
    setOverrideState(null);
    saveOverride(null);
  }, []);

  /** Move +/- N weeks from the currently-displayed week. Engages manual mode. */
  const shiftWeeks = useCallback(
    (delta: number) => {
      const base = override ?? new Date();
      const next = new Date(base);
      next.setDate(base.getDate() + delta * 7);
      setOverrideState(next);
      saveOverride(next);
    },
    [override],
  );

  return { info, setOverride, clearOverride, shiftWeeks };
}
