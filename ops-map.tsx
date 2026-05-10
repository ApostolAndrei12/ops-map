import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './header.js';
import { Sidebar } from './sidebar.js';
import { MapView, type MapViewHandle } from './map-view.js';
import { PinForm } from './pin-form.js';
import { TEAMS } from './teams.js';
import { usePlan } from './use-plan.js';
import { useWeek } from './use-week.js';
import type { Pin, PinType } from './types.js';
import styles from './ops-map.module.css';

type FormState =
  | { mode: 'create'; lat: number; lng: number }
  | { mode: 'edit'; pin: Pin };

function PlanScreen() {
  const { info: week, setOverride, clearOverride, shiftWeeks } = useWeek();
  const {
    pins,
    addPin,
    updatePin,
    assignTeam,
    unassignPin,
    removePin,
    clearAll,
  } = usePlan(week.monday);
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  const [draggingTeamId, setDraggingTeamId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const mapRef = useRef<MapViewHandle>(null);

  const pinCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    pins.forEach((p) => {
      if (p.teamId) counts[p.teamId] = (counts[p.teamId] ?? 0) + 1;
    });
    return counts;
  }, [pins]);

  const assignedCount = useMemo(() => pins.filter((p) => p.teamId).length, [pins]);

  // Today's date in ISO form (refreshes when week info ticks).
  const todayISO = useMemo(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [week.monday.getTime()]);

  const todaysCount = useMemo(
    () => pins.filter((p) => p.day === todayISO).length,
    [pins, todayISO],
  );

  const toggleHidden = (teamId: string) => {
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(teamId)) next.delete(teamId);
      else next.add(teamId);
      return next;
    });
  };

  const onClearWeek = () => {
    if (pins.length === 0) return;
    const ok = window.confirm(
      `Șterg toate cele ${pins.length} pin-uri din săptămâna ${week.number} (${week.rangeLabel})?`,
    );
    if (ok) clearAll();
  };

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((s) => !s);
  }, []);

  // After sidebar transition, refit Romania to fill the screen.
  useEffect(() => {
    const t = window.setTimeout(() => {
      mapRef.current?.refit();
    }, 320);
    return () => window.clearTimeout(t);
  }, [sidebarOpen]);

  return (
    <div className={`${styles.shell} ${sidebarOpen ? '' : styles.shellFull}`}>
      <Header
        pinCount={pins.length}
        assignedCount={assignedCount}
        todaysCount={todaysCount}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={toggleSidebar}
      />
      <Sidebar
        open={sidebarOpen}
        teams={TEAMS}
        hidden={hidden}
        pinCounts={pinCounts}
        onToggleHidden={toggleHidden}
        onDragStart={(id) => setDraggingTeamId(id)}
        onDragEnd={() => setDraggingTeamId(null)}
        onClearWeek={onClearWeek}
        week={week}
        onShiftWeek={shiftWeeks}
        onSetWeekDate={setOverride}
        onResetWeek={clearOverride}
        onClose={toggleSidebar}
      />
      <MapView
        ref={mapRef}
        pins={pins}
        teams={TEAMS}
        hidden={hidden}
        draggingTeamId={draggingTeamId}
        todayISO={todayISO}
        fullScreen={!sidebarOpen}
        onMapClick={(lat, lng) => setForm({ mode: 'create', lat, lng })}
        onAssign={assignTeam}
        onUnassign={unassignPin}
        onRemove={removePin}
        onEdit={(pin) => setForm({ mode: 'edit', pin })}
      />

      {form && form.mode === 'create' && (
        <PinForm
          mode="create"
          lat={form.lat}
          lng={form.lng}
          weekRange={{ monday: week.monday, sunday: week.sunday }}
          onCancel={() => setForm(null)}
          onSubmit={(data: { title: string; type: PinType; note: string; day: string; time: string }) => {
            addPin({ ...data, lat: form.lat, lng: form.lng });
            setForm(null);
          }}
        />
      )}
      {form && form.mode === 'edit' && (
        <PinForm
          mode="edit"
          initial={form.pin}
          lat={form.pin.lat}
          lng={form.pin.lng}
          weekRange={{ monday: week.monday, sunday: week.sunday }}
          onCancel={() => setForm(null)}
          onSubmit={(data) => {
            updatePin(form.pin.id, data);
            setForm(null);
          }}
        />
      )}
    </div>
  );
}

/**
 * Iulian Cântar — Operations Weekly Plan.
 * A fullscreen, control-room style operational map of Romania.
 */
export function OpsMap() {
  return (
    <Routes>
      <Route path="/" element={<PlanScreen />} />
      <Route path="*" element={<PlanScreen />} />
    </Routes>
  );
}
