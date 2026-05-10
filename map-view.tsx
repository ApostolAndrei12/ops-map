import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Pin, Team } from './types.js';
import { getTeam } from './teams.js';
import { JUDETE, centroidOf } from './judete-data.js';
import { CITIES, maxTierForZoom } from './cities-data.js';
import type { City } from './cities-data.js';
import { svgForType } from './pin-icons.js';
import { svgForTeam } from './team-icons.js';
import styles from './map-view.module.css';

type MapViewProps = {
  pins: Pin[];
  teams: Team[];
  hidden: Set<string>;
  draggingTeamId: string | null;
  /** Today's date in ISO YYYY-MM-DD; pins matching this get a pulsing accent. */
  todayISO: string;
  /** When true, sidebar is collapsed → use the full-screen zoom boost. */
  fullScreen?: boolean;
  onMapClick: (lat: number, lng: number) => void;
  onAssign: (pinId: string, teamId: string) => void;
  onUnassign: (pinId: string) => void;
  onRemove: (pinId: string) => void;
  onEdit: (pin: Pin) => void;
};

export type MapViewHandle = {
  refit: () => void;
};

// Pan boundary — keeps map inside Romania region.
const ROMANIA_BOUNDS = L.latLngBounds([43.55, 20.2], [48.3, 29.85]);

// Tight bounding box used for fitBounds (Maramureș → Dobrogea, Mehedinți → Vaslui).
const FIT_BOUNDS = L.latLngBounds([43.62, 20.28], [48.27, 29.72]);

// Sidebar width when open (px) and header height (px).
const SIDEBAR_PAD = 346;
const HEADER_PAD  = 80;

/**
 * Re-fit Romania so it fills the available space perfectly.
 * Works on first load, on resize and when the Home button is pressed.
 * full=true → sidebar is collapsed, use entire viewport width.
 */
function fitRomania(map: L.Map, animate = false, full = false): void {
  // Guard: if the container has no size yet, fitBounds crashes.
  const size = map.getSize();
  if (!size || size.x === 0 || size.y === 0) return;

  const paddingTopLeft: [number, number] = full ? [0, HEADER_PAD] : [SIDEBAR_PAD, HEADER_PAD];
  // fitBounds calculates the exact zoom to fill the available rect.
  // No manual boost — that caused it to always zoom IN instead of reset.
  map.fitBounds(FIT_BOUNDS, {
    paddingTopLeft,
    paddingBottomRight: [0, 20],
    animate,
  });
}

// ─── Icon helpers ───────────────────────────────────────────────────────────

function makePinIcon(pin: Pin, team: Team | undefined, isDropTarget: boolean, isToday: boolean) {
  const color = team?.color ?? '#94a3b8';
  const ring  = team ? color : 'rgba(255,255,255,0.6)';
  const glow  = isDropTarget
    ? `0 0 0 10px ${color}55, 0 0 36px ${color}`
    : `0 0 22px ${color}cc`;
  const svg   = team ? svgForTeam(team.id) : svgForType(pin.type);
  const badge = team ? `<span class="pinBadge">${escapeHtml(team.badge)}</span>` : '';
  const todayClass = isToday ? ' pinToday' : '';
  const time  = pin.time && isToday ? `<span class="pinTimeChip">${escapeHtml(pin.time)}</span>` : '';
  return L.divIcon({
    className: 'opsPinIcon',
    html: `
      <div class="pinWrap${todayClass}" data-pin-id="${pin.id}" style="--c:${color};--ring:${ring};--glow:${glow};">
        <div class="pinDisc">${svg}</div>
        ${badge}
        ${time}
      </div>`,
    iconSize:   [44, 34],
    iconAnchor: [22, 17],
  });
}

function makeBaseIcon(team: Team) {
  return L.divIcon({
    className: 'opsBaseIcon',
    html: `
      <div class="baseWrap" style="--c:${team.color};">
        <div class="baseDisc">${svgForTeam(team.id)}</div>
        <span class="baseBadge">${escapeHtml(team.badge)}</span>
      </div>`,
    iconSize:   [32, 24],
    iconAnchor: [16, 12],
  });
}

function makeJudetLabelIcon(name: string) {
  return L.divIcon({
    className: 'judetLabelIcon',
    html: `<div class="judetLabel">${escapeHtml(name.toUpperCase())}</div>`,
    iconSize:   [10, 10],
    iconAnchor: [5, 5],
  });
}

function makeCityIcon(city: City) {
  const tierClass = city.tier === 1 ? ' cityTier1' : city.tier === 2 ? ' cityTier2' : city.tier === 3 ? ' cityTier3' : ' cityTier4';
  return L.divIcon({
    className: 'cityLabelIcon',
    html: `<div class="cityLabel${tierClass}"><span class="cityDot"></span><span class="cityName">${escapeHtml(city.name)}</span></div>`,
    iconSize:   [10, 10],
    iconAnchor: [5, 5],
  });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c] ?? c));
}

function formatDay(day: string): string {
  if (!day) return '';
  const d = new Date(`${day}T12:00:00`);
  if (Number.isNaN(d.getTime())) return day;
  return d.toLocaleDateString('ro-RO', { weekday: 'short', day: '2-digit', month: 'short' });
}

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Full-screen Romania operational map.
 * - 42 județe polygons with hover highlight
 * - Team vehicle base markers
 * - Job pin markers with team colors
 * - City labels that appear progressively as the user zooms in
 * - Two-stage popup: quick bubble → full details panel
 */
export const MapView = forwardRef<MapViewHandle, MapViewProps>(function MapView(
  { pins, teams, hidden, draggingTeamId, onMapClick, todayISO, fullScreen = false, onAssign, onUnassign, onRemove, onEdit },
  ref,
) {
  const fullScreenRef   = useRef<boolean>(fullScreen);
  fullScreenRef.current = fullScreen;

  const containerRef    = useRef<HTMLDivElement>(null);
  const mapRef          = useRef<L.Map | null>(null);
  const markersRef      = useRef<Map<string, L.Marker>>(new Map());
  const baseMarkersRef  = useRef<Map<string, L.Marker>>(new Map());
  const judetLabelsRef  = useRef<L.Marker[]>([]);
  const cityMarkersRef  = useRef<L.Marker[]>([]);
  const linesRef        = useRef<L.Polyline[]>([]);

  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null);
  const [openPinId,    setOpenPinId]    = useState<string | null>(null);
  const [showDetails,  setShowDetails]  = useState<boolean>(false);

  // Expose a refit() handle so the parent can recalculate size after
  // sidebar animation without resetting the current zoom level.
  useImperativeHandle(ref, () => ({
    refit: () => {
      const map = mapRef.current;
      if (!map) return;
      const z = map.getZoom();
      const c = map.getCenter();
      map.invalidateSize({ pan: false, animate: false });
      map.setView(c, z, { animate: false });
    },
  }), []);

  // ── Init map (runs once) ────────────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      zoomControl:        false,
      attributionControl: false,
      maxBounds:          ROMANIA_BOUNDS,
      maxBoundsViscosity: 1.0,
      minZoom:            5,
      maxZoom:            12,
      zoomSnap:           0.1,
      zoomDelta:          0.5,
      worldCopyJump:      false,
      scrollWheelZoom:    true,
      // Leaflet needs an initial center+zoom before fitBounds works.
      center:             [45.9432, 24.9668],
      zoom:               7,
    });

    // Județe polygons.
    L.geoJSON(JUDETE, {
      style: () => ({ color: '#22c55e', weight: 1.6, opacity: 0.95, fillColor: '#0e3522', fillOpacity: 0.9 }),
      onEachFeature: (feature, layer) => {
        const name = (feature.properties as { NAME?: string }).NAME ?? '';
        layer.on('mouseover', () => {
          (layer as L.Path).setStyle({ fillColor: '#1f5c3a', fillOpacity: 1, weight: 2.4 });
        });
        layer.on('mouseout', () => {
          (layer as L.Path).setStyle({ color: '#22c55e', weight: 1.6, opacity: 0.95, fillColor: '#0e3522', fillOpacity: 0.9 });
        });
        layer.on('click', (e: L.LeafletMouseEvent) => {
          onMapClick(e.latlng.lat, e.latlng.lng);
        });
        if (name) {
          (layer as L.Path).bindTooltip(name.toUpperCase(), {
            permanent: false, direction: 'top', className: 'judetTooltip', sticky: false, opacity: 0,
          });
        }
      },
    }).addTo(map);

    // Permanent județ-name labels at centroids.
    JUDETE.features.forEach((f) => {
      const name = (f.properties as { NAME?: string }).NAME ?? '';
      if (!name) return;
      const geom = f.geometry as GeoJSON.Polygon | GeoJSON.MultiPolygon;
      const [lat, lng] = centroidOf(geom);
      const label = L.marker([lat, lng], {
        icon: makeJudetLabelIcon(name),
        interactive: false,
        keyboard:    false,
      }).addTo(map);
      judetLabelsRef.current.push(label);
    });

    // Bucharest emphasis dot.
    L.circleMarker([44.4268, 26.1025], {
      radius: 5, color: '#fff', weight: 2, fillColor: '#22c55e', fillOpacity: 1, interactive: false,
    }).addTo(map);

    // City labels — created once, shown/hidden based on zoom level.
    CITIES.forEach((city) => {
      const marker = L.marker([city.lat, city.lng], {
        icon:         makeCityIcon(city),
        interactive:  false,
        keyboard:     false,
        zIndexOffset: -200,
      });
      (marker as L.Marker & { _tier: number })._tier = city.tier;
      cityMarkersRef.current.push(marker);
    });

    // Sync city visibility whenever zoom changes.
    const syncCities = () => {
      const z       = map.getZoom();
      const maxTier = maxTierForZoom(z);
      cityMarkersRef.current.forEach((m) => {
        const tier       = (m as L.Marker & { _tier: number })._tier;
        const shouldShow = maxTier > 0 && tier <= maxTier;
        const isOnMap    = map.hasLayer(m);
        if (shouldShow && !isOnMap) m.addTo(map);
        else if (!shouldShow && isOnMap) m.remove();
      });
    };
    map.on('zoomend', syncCities);

    // Empty-area click → add pin.
    map.on('click', (e: L.LeafletMouseEvent) => {
      const target = e.originalEvent.target as HTMLElement | null;
      if (target && target.closest('.leaflet-interactive')) return;
      setOpenPinId(null);
      setShowDetails(false);
      onMapClick(e.latlng.lat, e.latlng.lng);
    });

    mapRef.current = map;

    // Re-fit now that all layers are added.
    fitRomania(map, false, fullScreenRef.current);
    syncCities();

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-fit on window resize.
  useEffect(() => {
    const handler = () => {
      const map = mapRef.current;
      if (!map) return;
      map.invalidateSize();
      fitRomania(map, false, fullScreenRef.current);
    };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  // ── Sync base markers ───────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    baseMarkersRef.current.forEach((m) => m.remove());
    baseMarkersRef.current.clear();

    const byKey = new Map<string, Team[]>();
    teams.forEach((team) => {
      if (hidden.has(team.id)) return;
      const key = `${team.base.lat.toFixed(3)},${team.base.lng.toFixed(3)}`;
      const arr = byKey.get(key) ?? [];
      arr.push(team);
      byKey.set(key, arr);
    });

    byKey.forEach((groupTeams) => {
      groupTeams.forEach((team) => {
        // Coords already offset in teams.ts — no runtime stacking needed.
        const m = L.marker([team.base.lat, team.base.lng], {
          icon: makeBaseIcon(team),
          interactive: true,
          keyboard:    false,
          zIndexOffset: 500,
        })
          .bindTooltip(`${team.name} • BAZĂ`, { direction: 'top', offset: [0, -10], className: 'baseTooltip' })
          .addTo(map);
        baseMarkersRef.current.set(team.id, m);
      });
    });
  }, [teams, hidden]);

  // ── Sync pin markers ────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((m) => m.remove());
    markersRef.current.clear();

    pins.forEach((pin) => {
      const team         = getTeam(pin.teamId);
      if (team && hidden.has(team.id)) return;
      const isDropTarget = hoveredPinId === pin.id && draggingTeamId !== null;
      const isToday      = !!pin.day && pin.day === todayISO;
      const marker       = L.marker([pin.lat, pin.lng], {
        icon:         makePinIcon(pin, team, isDropTarget, isToday),
        riseOnHover:  true,
        zIndexOffset: isToday ? 2000 : 1000,
      }).addTo(map);

      marker.on('click', (ev) => {
        L.DomEvent.stopPropagation(ev);
        setOpenPinId((cur) => (cur === pin.id ? null : pin.id));
        setShowDetails(false);
      });

      const el = marker.getElement();
      if (el) {
        el.addEventListener('dragover', (ev) => {
          ev.preventDefault();
          (ev as DragEvent).dataTransfer!.dropEffect = 'move';
          setHoveredPinId(pin.id);
        });
        el.addEventListener('dragleave', () => {
          setHoveredPinId((cur) => (cur === pin.id ? null : cur));
        });
        el.addEventListener('drop', (ev) => {
          ev.preventDefault();
          const teamId = (ev as DragEvent).dataTransfer?.getData('text/team-id');
          if (teamId) onAssign(pin.id, teamId);
          setHoveredPinId(null);
        });
      }

      markersRef.current.set(pin.id, marker);
    });
  }, [pins, hidden, draggingTeamId, hoveredPinId, todayISO, onAssign]);

  // ── Sync route lines ────────────────────────────────────────────────────
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    linesRef.current.forEach((l) => l.remove());
    linesRef.current = [];

    teams.forEach((team) => {
      if (hidden.has(team.id)) return;
      const teamPins = pins
        .filter((p) => p.teamId === team.id)
        .sort((a, b) => a.createdAt - b.createdAt);
      if (teamPins.length === 0) return;

      const points: [number, number][] = [
        [team.base.lat, team.base.lng],
        ...teamPins.map((p) => [p.lat, p.lng] as [number, number]),
      ];

      const glow = L.polyline(points, { color: team.color, weight: 14, opacity: 0.2, lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map);
      const line = L.polyline(points, { color: team.color, weight: 3.5, opacity: 0.95, dashArray: '10 8', lineCap: 'round', lineJoin: 'round', interactive: false }).addTo(map);
      linesRef.current.push(glow, line);
    });
  }, [pins, teams, hidden]);

  // ── Popup position sync ─────────────────────────────────────────────────
  const openPinData = useMemo(
    () => (openPinId ? pins.find((p) => p.id === openPinId) ?? null : null),
    [openPinId, pins],
  );

  const [popupPos, setPopupPos] = useState<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !openPinData) { setPopupPos(null); return; }
    const update = () => {
      const point = map.latLngToContainerPoint([openPinData.lat, openPinData.lng]);
      setPopupPos({ x: point.x, y: point.y });
    };
    update();
    map.on('move zoom resize', update);
    return () => { map.off('move zoom resize', update); };
  }, [openPinData]);

  // ── Controls ────────────────────────────────────────────────────────────
  const zoomIn  = () => mapRef.current?.zoomIn(0.5);
  const zoomOut = () => mapRef.current?.zoomOut(0.5);

  /**
   * Home button — re-fits Romania to fill the entire available screen,
   * animated, regardless of current zoom or pan position.
   */
  const resetView = () => {
    const map = mapRef.current;
    if (!map) return;
    fitRomania(map, true, fullScreenRef.current);
  };

  const closePopup = () => { setOpenPinId(null); setShowDetails(false); };
  const openTeam   = openPinData ? getTeam(openPinData.teamId) : undefined;

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <div className={styles.root}>
      <div ref={containerRef} className={styles.map} />

      <div className={styles.controls}>
        <button type="button" className={styles.ctrlBtn} onClick={zoomIn} aria-label="Zoom in">+</button>
        <button type="button" className={styles.ctrlBtn} onClick={zoomOut} aria-label="Zoom out">−</button>
        <button
          type="button"
          className={styles.ctrlBtn}
          onClick={resetView}
          aria-label="Repozitionează harta"
          title="Repozitionează — toată România pe ecran"
        >
          ⌂
        </button>
      </div>

      {/* Quick popup (click on pin) */}
      {openPinData && popupPos && !showDetails && (
        <div
          className={styles.quick}
          style={{ left: popupPos.x, top: popupPos.y - 50 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className={styles.quickInner}>
            <span className={styles.quickTitle}>{openPinData.title}</span>
            {openTeam && (
              <span className={styles.quickTeam} style={{ background: openTeam.color, color: '#04130b' }}>
                {openTeam.name}
              </span>
            )}
          </div>
          <div className={styles.quickActions}>
            <button type="button" className={styles.quickDetailsBtn} onClick={() => setShowDetails(true)}>
              DETALII
            </button>
            <button type="button" className={styles.quickCloseBtn} onClick={closePopup} aria-label="Close">✕</button>
          </div>
          <div className={styles.quickArrow} />
        </div>
      )}

      {/* Full details panel */}
      {openPinData && showDetails && (
        <div className={styles.detailsBackdrop} onClick={closePopup}>
          <div className={styles.details} onClick={(e) => e.stopPropagation()}>
            <div className={styles.detailsHeader}>
              <div>
                <div className={styles.detailsType}>{openPinData.type.toUpperCase()}</div>
                <div className={styles.detailsTitle}>{openPinData.title}</div>
              </div>
              <button type="button" className={styles.detailsClose} onClick={closePopup} aria-label="Close">✕</button>
            </div>

            {openTeam && (
              <div className={styles.detailsTeam} style={{ background: `${openTeam.color}22`, borderColor: openTeam.color }}>
                <span className={styles.detailsTeamBadge} style={{ background: openTeam.color }}>{openTeam.badge}</span>
                <span className={styles.detailsTeamName}>{openTeam.name}</span>
              </div>
            )}

            <div className={styles.detailsGrid}>
              <div className={styles.detailsField}>
                <div className={styles.detailsLabel}>ZIUA</div>
                <div className={styles.detailsValue}>{openPinData.day ? formatDay(openPinData.day) : '—'}</div>
              </div>
              <div className={styles.detailsField}>
                <div className={styles.detailsLabel}>ORA</div>
                <div className={styles.detailsValue}>{openPinData.time || '—'}</div>
              </div>
            </div>

            {openPinData.note && (
              <div className={styles.detailsNote}>
                <div className={styles.detailsLabel}>NOTĂ</div>
                <div className={styles.detailsNoteText}>{openPinData.note}</div>
              </div>
            )}

            <div className={styles.detailsActions}>
              <button type="button" className={styles.detailsBtn} onClick={() => { onEdit(openPinData); closePopup(); }}>
                ✎ Editează
              </button>
              {openPinData.teamId && (
                <button type="button" className={styles.detailsBtn} onClick={() => { onUnassign(openPinData.id); }}>
                  Dezasignează
                </button>
              )}
              <button
                type="button"
                className={`${styles.detailsBtn} ${styles.detailsBtnDanger}`}
                onClick={() => { onRemove(openPinData.id); closePopup(); }}
              >
                🗑 Șterge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
