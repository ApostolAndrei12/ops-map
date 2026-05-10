import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Pin, PinType } from './types.js';
import { getWeekInfo } from './use-week.js';

const STORAGE_KEY = 'iuliancantar.ops-map.plan.v3';

/** Storage shape: pins grouped by ISO week key "YYYY-Wxx". */
type PlanByWeek = Record<string, Pin[]>;

function weekKey(d: Date): string {
  const w = getWeekInfo(d);
  return `${w.year}-W${String(w.number).padStart(2, '0')}`;
}

function loadPlans(): PlanByWeek {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Migrate from v2 (single bucket) to v3 (per-week buckets).
      return migrateFromV2();
    }
    const parsed = JSON.parse(raw) as PlanByWeek;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed;
  } catch {
    return {};
  }
}

function migrateFromV2(): PlanByWeek {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem('iuliancantar.ops-map.plan.v2');
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { pins: Pin[] };
    if (!parsed?.pins?.length) return {};
    // Drop everything from old version into the current week.
    const key = weekKey(new Date());
    const migrated: PlanByWeek = {
      [key]: parsed.pins.map((p) => ({
        day: '',
        time: '',
        ...p,
      })),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    return migrated;
  } catch {
    return {};
  }
}

function savePlans(plans: PlanByWeek) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
  } catch {
    /* ignore quota errors */
  }
}

/**
 * Input for adding/updating a pin.
 */
export type PinInput = {
  title: string;
  type: PinType;
  note: string;
  day: string;
  time: string;
  lat: number;
  lng: number;
};

/**
 * Per-week plan hook. The active week is provided by the caller — switching
 * weeks shows that week's pins independently. Pins are auto-namespaced by
 * the week's Monday so changing the week scopes adds, edits, and clears.
 */
export function usePlan(currentWeekMonday: Date) {
  const [plans, setPlans] = useState<PlanByWeek>({});
  const key = useMemo(() => weekKey(currentWeekMonday), [currentWeekMonday]);

  useEffect(() => {
    setPlans(loadPlans());
  }, []);

  useEffect(() => {
    savePlans(plans);
  }, [plans]);

  const pins = plans[key] ?? [];

  const addPin = useCallback(
    (input: PinInput) => {
      setPlans((prev) => {
        const list = prev[key] ?? [];
        return {
          ...prev,
          [key]: [
            ...list,
            {
              id: `pin-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              title: input.title,
              type: input.type,
              note: input.note,
              day: input.day,
              time: input.time,
              lat: input.lat,
              lng: input.lng,
              teamId: null,
              createdAt: Date.now(),
            },
          ],
        };
      });
    },
    [key],
  );

  const updatePin = useCallback(
    (pinId: string, patch: Partial<Omit<Pin, 'id' | 'createdAt'>>) => {
      setPlans((prev) => {
        const list = prev[key] ?? [];
        return {
          ...prev,
          [key]: list.map((p) => (p.id === pinId ? { ...p, ...patch } : p)),
        };
      });
    },
    [key],
  );

  const assignTeam = useCallback(
    (pinId: string, teamId: string) => {
      setPlans((prev) => {
        const list = prev[key] ?? [];
        return {
          ...prev,
          [key]: list.map((p) => (p.id === pinId ? { ...p, teamId } : p)),
        };
      });
    },
    [key],
  );

  const unassignPin = useCallback(
    (pinId: string) => {
      setPlans((prev) => {
        const list = prev[key] ?? [];
        return {
          ...prev,
          [key]: list.map((p) => (p.id === pinId ? { ...p, teamId: null } : p)),
        };
      });
    },
    [key],
  );

  const removePin = useCallback(
    (pinId: string) => {
      setPlans((prev) => {
        const list = prev[key] ?? [];
        return { ...prev, [key]: list.filter((p) => p.id !== pinId) };
      });
    },
    [key],
  );

  const clearAll = useCallback(() => {
    setPlans((prev) => ({ ...prev, [key]: [] }));
  }, [key]);

  /**
   * Copy every pin from the current week into next week's bucket. New ids
   * are generated so the two weeks remain independent.
   */
  const copyToNextWeek = useCallback(() => {
    const nextMonday = new Date(currentWeekMonday);
    nextMonday.setDate(currentWeekMonday.getDate() + 7);
    const nextKey = weekKey(nextMonday);
    setPlans((prev) => {
      const source = prev[key] ?? [];
      if (source.length === 0) return prev;
      const cloned = source.map((p) => ({
        ...p,
        id: `pin-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        createdAt: Date.now(),
      }));
      const existing = prev[nextKey] ?? [];
      return { ...prev, [nextKey]: [...existing, ...cloned] };
    });
    return nextKey;
  }, [currentWeekMonday, key]);

  return {
    pins,
    addPin,
    updatePin,
    assignTeam,
    unassignPin,
    removePin,
    clearAll,
    copyToNextWeek,
  };
}
