import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, MapPin, X } from 'lucide-react';
import {
  DIFFICULTY_LEVELS,
  DIFFICULTY_ORDER,
  NEPAL_BORDER_PATH,
  NEPAL_CITIES,
  NEPAL_PEAKS,
  NEPAL_REGION_LABELS,
  computeRoutesBoundingBox,
  getTrekAtlasRoute,
  getTrekLevelKey,
  parseAltitudeMeters,
  parseDays,
  parsePriceNumber,
} from '../../data/nepalAtlasData';

function computeZoomTransform(box) {
  if (!box) return { s: 1, tx: 0, ty: 0 };
  let [minX, minY, maxX, maxY] = [
    box[0] - 36,
    box[1] - 36,
    box[2] + 36,
    box[3] + 36,
  ];
  if (maxX - minX < 200) {
    const cx = (minX + maxX) / 2;
    minX = cx - 100;
    maxX = cx + 100;
  }
  if (maxY - minY < 118) {
    const cy = (minY + maxY) / 2;
    minY = cy - 59;
    maxY = cy + 59;
  }
  const scale = Math.min(4, Math.max(1, Math.min(1000 / (maxX - minX), 585 / (maxY - minY))));
  if (scale <= 1.05) return { s: 1, tx: 0, ty: 0 };
  const tx = Math.min(0, Math.max(1000 - 1000 * scale, 500 - ((minX + maxX) / 2) * scale));
  const ty = Math.min(0, Math.max(585 - 585 * scale, 292.5 - ((minY + maxY) / 2) * scale));
  return { s: scale, tx, ty };
}

const NepalAtlasMap = ({
  allTreks,
  visibleTreks,
  regionFilter,
  difficultyFilter,
  hoveredTrekId,
  pinnedTrekId,
  onHoverTrek,
  onPinTrek,
  onToggleRegion,
  onToggleDifficulty,
  onResetAll,
}) => {
  const svgRef = useRef(null);
  const [svgWidth, setSvgWidth] = useState(520);

  useEffect(() => {
    const el = svgRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const obs = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect?.width;
      if (w && w > 0) setSvgWidth(w);
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const visibleIds = useMemo(
    () => new Set(visibleTreks.map((t) => t.id)),
    [visibleTreks]
  );

  const levelCounts = useMemo(() => {
    const counts = { Easy: 0, Moderate: 0, Challenging: 0, Strenuous: 0 };
    const regionPool =
      regionFilter && regionFilter !== 'All'
        ? allTreks.filter((t) => t.region.includes(regionFilter))
        : allTreks;

    for (const t of regionPool) {
      const key = getTrekLevelKey(t);
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }, [allTreks, regionFilter]);

  const activeId = hoveredTrekId || pinnedTrekId;
  const activeTrek = useMemo(
    () => (activeId ? allTreks.find((t) => t.id === activeId) || null : null),
    [allTreks, activeId]
  );
  const pinnedTrek = useMemo(
    () => (pinnedTrekId ? allTreks.find((t) => t.id === pinnedTrekId) || null : null),
    [allTreks, pinnedTrekId]
  );

  const hasFilters =
    (regionFilter && regionFilter !== 'All') ||
    (difficultyFilter && difficultyFilter !== 'All') ||
    visibleTreks.length !== allTreks.length;

  const focusBox = useMemo(() => {
    if (pinnedTrek) return computeRoutesBoundingBox([pinnedTrek]);
    if (hasFilters && visibleTreks.length > 0 && visibleTreks.length < allTreks.length) {
      return computeRoutesBoundingBox(visibleTreks);
    }
    return null;
  }, [pinnedTrek, hasFilters, visibleTreks, allTreks.length]);

  const { s: zoomScale, tx, ty } = useMemo(
    () => computeZoomTransform(focusBox),
    [focusBox]
  );

  const strokeScale = 1000 / svgWidth / zoomScale;
  const isCompactSvg = svgWidth < 520;
  const isZoomed = zoomScale > 1.4;

  const hiddenTreks = useMemo(
    () => allTreks.filter((t) => !visibleIds.has(t.id)),
    [allTreks, visibleIds]
  );
  const shownTreks = useMemo(
    () => allTreks.filter((t) => visibleIds.has(t.id)),
    [allTreks, visibleIds]
  );

  const trailheads = useMemo(() => {
    if (!isZoomed || activeId || shownTreks.length > 8) return [];
    const seen = new Set();
    const list = [];
    for (const t of shownTreks) {
      const route = getTrekAtlasRoute(t);
      const label = route?.start?.label || '';
      if (!label || seen.has(label)) continue;
      seen.add(label);
      const tooClose = [...NEPAL_CITIES, ...list].some(
        (pt) => Math.hypot(pt.x - route.start.x, pt.y - route.start.y) / strokeScale < 34
      );
      if (!tooClose) list.push(route.start);
    }
    return list;
  }, [isZoomed, activeId, shownTreks, strokeScale]);

  const activeRoute = activeTrek ? getTrekAtlasRoute(activeTrek) : null;
  const activeLevelKey = activeTrek ? getTrekLevelKey(activeTrek) : null;
  const pinnedRoute = pinnedTrek ? getTrekAtlasRoute(pinnedTrek) : null;

  return (
    <aside id="nepal-map" className="atlas-card" aria-label="Interactive Nepal trekking map">
      <div className="atlas-glow" aria-hidden="true" />

      <div className="atlas-head">
        <div className="atlas-head-copy">
          <p className="atlas-eyebrow">Where each trek goes</p>
          <p className="atlas-sub">
            {pinnedTrek && pinnedRoute
              ? `${pinnedTrek.shortTitle}, from ${pinnedRoute.start.label}.`
              : hasFilters
              ? `${visibleTreks.length} matching ${visibleTreks.length === 1 ? 'route' : 'routes'}. Tap a line to see it up close.`
              : `All ${allTreks.length} routes, drawn from our own waypoints. Tap a line or a region.`}
          </p>
        </div>

        {(hasFilters || pinnedTrek) && (
          <button
            type="button"
            className="atlas-reset-btn"
            onClick={() => {
              onPinTrek(null);
              onResetAll();
            }}
          >
            <X size={14} aria-hidden="true" />
            <span>Show all treks</span>
          </button>
        )}
      </div>

      <div className="atlas-svg-wrap">
        <svg
          ref={svgRef}
          viewBox="0 0 1000 585"
          className="atlas-svg"
          role="img"
          aria-label={`Map of Nepal with ${visibleTreks.length} trek routes drawn from their waypoints.`}
          onMouseLeave={() => onHoverTrek(null)}
        >
          <defs>
            <radialGradient id="atlas-land" cx="60%" cy="45%" r="70%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.03" />
            </radialGradient>
          </defs>

          <g
            className="atlas-zoom"
            style={{
              transform: `translate(${tx}px, ${ty}px) scale(${zoomScale})`,
              transformOrigin: '0 0',
            }}
          >
            <path
              d={NEPAL_BORDER_PATH}
              fill="url(#atlas-land)"
              stroke="#ffffff"
              strokeOpacity="0.3"
              strokeWidth={strokeScale}
            />

            {hiddenTreks.map((trek) => {
              const route = getTrekAtlasRoute(trek);
              return (
                <path
                  key={`dim-${trek.id}`}
                  d={route.path}
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.14"
                  strokeWidth={1.5 * strokeScale}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}

            {shownTreks.map((trek, idx) => {
              const route = getTrekAtlasRoute(trek);
              const levelKey = getTrekLevelKey(trek);
              const strokeColor = DIFFICULTY_LEVELS[levelKey].colorOnDark;
              return (
                <path
                  key={trek.id}
                  d={route.path}
                  pathLength={1}
                  className="atlas-route-draw"
                  style={{ animationDelay: `${120 + idx * 25}ms` }}
                  fill="none"
                  stroke={strokeColor}
                  strokeOpacity={activeId ? 0.45 : 0.9}
                  strokeWidth={2.25 * strokeScale}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}

            {trailheads.map((pt) => (
              <g key={`th-${pt.label}`} pointerEvents="none">
                <circle cx={pt.x} cy={pt.y} r={3 * strokeScale} fill="#ffffff" />
                <text
                  x={pt.x - 6 * strokeScale}
                  y={pt.y + 4 * strokeScale}
                  textAnchor="end"
                  fontSize={10 * strokeScale}
                  fill="#ffffff"
                  fillOpacity="0.82"
                  paintOrder="stroke"
                  stroke="#0F2138"
                  strokeWidth={3 * strokeScale}
                >
                  {pt.label}
                </text>
              </g>
            ))}

            {NEPAL_CITIES.map((city) => {
              const inBounds = city.x * zoomScale + tx > 8 && city.x * zoomScale + tx < 940;
              return (
                <g key={city.label}>
                  <circle
                    cx={city.x}
                    cy={city.y}
                    r={4.5 * strokeScale}
                    fill="#0F2138"
                    stroke="#ffffff"
                    strokeWidth={1.5 * strokeScale}
                  />
                  {inBounds && (
                    <text
                      x={city.x + 7 * strokeScale}
                      y={city.y + 13 * strokeScale}
                      fontSize={(isCompactSvg ? 9 : 11) * strokeScale}
                      fontWeight="600"
                      fill="#ffffff"
                      fillOpacity="0.85"
                      paintOrder="stroke"
                      stroke="#0F2138"
                      strokeWidth={3 * strokeScale}
                    >
                      {city.label}
                    </text>
                  )}
                </g>
              );
            })}

            {NEPAL_PEAKS.map((peak) => (
              <g key={peak.label}>
                <path
                  d={`M${peak.x} ${peak.y - 5 * strokeScale} L${peak.x + 4.5 * strokeScale} ${peak.y + 3 * strokeScale} L${peak.x - 4.5 * strokeScale} ${peak.y + 3 * strokeScale} Z`}
                  fill="#ffffff"
                  fillOpacity="0.75"
                />
                {isZoomed && (
                  <text
                    x={peak.x + 7 * strokeScale}
                    y={peak.y + 3 * strokeScale}
                    fontSize={10 * strokeScale}
                    fill="#ffffff"
                    fillOpacity="0.72"
                    paintOrder="stroke"
                    stroke="#0F2138"
                    strokeWidth={3 * strokeScale}
                  >
                    {peak.label} {peak.elevation.toLocaleString('en-US')} m
                  </text>
                )}
              </g>
            ))}

            {activeTrek && activeRoute && activeLevelKey && (
              <g pointerEvents="none">
                <path
                  d={activeRoute.path}
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.28"
                  strokeWidth={9 * strokeScale}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d={activeRoute.path}
                  fill="none"
                  stroke={DIFFICULTY_LEVELS[activeLevelKey].colorOnDark}
                  strokeWidth={3.5 * strokeScale}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx={activeRoute.end.x}
                  cy={activeRoute.end.y}
                  r={4 * strokeScale}
                  fill="#0F2138"
                  stroke="#ffffff"
                  strokeWidth={2 * strokeScale}
                />
                <circle
                  cx={activeRoute.start.x}
                  cy={activeRoute.start.y}
                  r={5 * strokeScale}
                  fill="#ffffff"
                />
                <text
                  x={activeRoute.start.x}
                  y={activeRoute.start.y - 10 * strokeScale}
                  textAnchor="middle"
                  fontSize={11 * strokeScale}
                  fontWeight="700"
                  fill="#ffffff"
                  paintOrder="stroke"
                  stroke="#0F2138"
                  strokeWidth={3.5 * strokeScale}
                >
                  {activeRoute.start.label}
                </text>
              </g>
            )}

            {!isZoomed &&
              NEPAL_REGION_LABELS.filter((lbl) => !(isCompactSvg && lbl.minor)).map((lbl) => {
                const isSelectedRegion = regionFilter === lbl.name;
                return (
                  <text
                    key={lbl.name}
                    x={lbl.x}
                    y={lbl.y}
                    textAnchor={lbl.anchor}
                    fontSize={(isCompactSvg ? 9 : 10.5) * strokeScale}
                    fontWeight="700"
                    letterSpacing={1.2 * strokeScale}
                    fill={isSelectedRegion ? '#FFFFFF' : '#fde68a'}
                    fillOpacity="0.92"
                    paintOrder="stroke"
                    stroke="#0F2138"
                    strokeWidth={3 * strokeScale}
                    className="atlas-region-label"
                    onClick={() => onToggleRegion(lbl.name)}
                  >
                    {lbl.name}
                  </text>
                );
              })}

            {shownTreks.map((trek) => {
              const route = getTrekAtlasRoute(trek);
              return (
                <path
                  key={`hit-${trek.id}`}
                  data-slug={trek.id}
                  d={route.path}
                  fill="none"
                  stroke="transparent"
                  strokeWidth={14 * strokeScale}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="atlas-hit-path"
                  pointerEvents="stroke"
                  onMouseEnter={() => onHoverTrek(trek.id)}
                  onClick={() => onPinTrek(pinnedTrekId === trek.id ? null : trek.id)}
                />
              );
            })}
          </g>
        </svg>
      </div>

      <div className="atlas-pills" role="group" aria-label="Filter map by difficulty">
        {DIFFICULTY_ORDER.map((key) => {
          const def = DIFFICULTY_LEVELS[key];
          const isPressed = difficultyFilter === key;
          const count = levelCounts[key] || 0;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={isPressed}
              disabled={count === 0 && !isPressed}
              onClick={() => onToggleDifficulty(isPressed ? 'All' : key)}
              className={`atlas-pill ${isPressed ? 'is-active' : ''}`}
            >
              <span
                className="atlas-pill-swatch"
                style={{ backgroundColor: def.colorOnDark }}
                aria-hidden="true"
              />
              <span>{def.label}</span>
              <span className="atlas-pill-count tabular-nums">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="atlas-footer-slot">
        {activeTrek && activeRoute && activeLevelKey ? (
          <div className="atlas-selected-card">
            <img
              src={activeTrek.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="atlas-selected-thumb"
            />
            <div className="atlas-selected-copy">
              <p className="atlas-selected-meta">
                <span
                  className="atlas-selected-dot"
                  style={{ backgroundColor: DIFFICULTY_LEVELS[activeLevelKey].colorOnDark }}
                  aria-hidden="true"
                />
                <span>
                  {DIFFICULTY_LEVELS[activeLevelKey].label} · starts at {activeRoute.start.label}
                </span>
              </p>
              <p className="atlas-selected-title">{activeTrek.shortTitle}</p>
              <p className="atlas-selected-specs tabular-nums">
                {parseDays(activeTrek)} days · up to{' '}
                {parseAltitudeMeters(activeTrek).toLocaleString('en-US')} m · from $
                {parsePriceNumber(activeTrek).toLocaleString('en-US')}
              </p>
            </div>
            <div className="atlas-selected-actions">
              <Link to={`/treks/${activeTrek.id}`} className="atlas-view-btn">
                <span>View trek</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              {pinnedTrek && pinnedTrek.id === activeTrek.id && (
                <button
                  type="button"
                  className="atlas-close-pin"
                  aria-label="Clear selected trek"
                  onClick={() => onPinTrek(null)}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          <p className="atlas-default-note">
            <MapPin size={16} className="atlas-note-icon" aria-hidden="true" />
            <span>Most treks start a drive or short flight from Kathmandu or Pokhara.</span>
          </p>
        )}
      </div>
    </aside>
  );
};

export default NepalAtlasMap;
