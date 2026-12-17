import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  Footprints,
  Mountain,
  Pause,
  Play,
  RotateCcw,
  Utensils,
  BedDouble,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

const MAP_W = 920;
const MAP_H = 440;
const ZOOM_STEPS = [1, 1.45, 2.0];

const formatO2 = (altM) => Math.round(100 * Math.exp(-altM / 8400));

const buildSmoothPath = (points) => {
  if (!points || points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x} ${p2.y}`;
  }
  return d;
};

const InteractiveRouteMap = ({ routeMap, activeDayIndex, onSelectDay, onJumpToDayDetails }) => {
  const days = routeMap?.days || [];
  const safeIdx = Math.max(0, Math.min(activeDayIndex, days.length - 1));
  const activeDay = days[safeIdx] || days[0];

  const [zoomIndex, setZoomIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const zoom = ZOOM_STEPS[zoomIndex];

  useEffect(() => {
    setIsPlaying(false);
    setZoomIndex(0);
  }, [routeMap?.subtitle]);

  useEffect(() => {
    if (!isPlaying || days.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      onSelectDay((prev) => {
        if (prev >= days.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1350);
    return () => window.clearInterval(timer);
  }, [isPlaying, days.length, onSelectDay]);

  const fullPathD = useMemo(() => buildSmoothPath(days), [days]);
  const completedPathD = useMemo(
    () => buildSmoothPath(days.slice(0, safeIdx + 1)),
    [days, safeIdx]
  );

  // Dynamic viewBox centered on the selected waypoint when zoomed in
  const viewBoxStr = useMemo(() => {
    if (zoom <= 1 || !activeDay) return `0 0 ${MAP_W} ${MAP_H}`;
    const vw = MAP_W / zoom;
    const vh = MAP_H / zoom;
    const vx = Math.max(0, Math.min(MAP_W - vw, activeDay.x - vw / 2));
    const vy = Math.max(0, Math.min(MAP_H - vh, activeDay.y - vh / 2));
    return `${vx.toFixed(1)} ${vy.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`;
  }, [zoom, activeDay]);

  // Compute synced elevation profile geometry
  const elevationData = useMemo(() => {
    if (days.length === 0) return { points: [], sleepLine: '', areaPath: '', maxScale: 6000, minScale: 600 };
    const allAlts = days.flatMap((d) => [d.altitudeM, d.maxAltitudeM || d.altitudeM]);
    const minAlt = Math.min(...allAlts);
    const maxAlt = Math.max(...allAlts);
    const minScale = Math.max(0, Math.floor((minAlt - 300) / 200) * 200);
    const maxScale = Math.ceil((maxAlt + 350) / 500) * 500;
    const span = Math.max(1000, maxScale - minScale);

    const padX = 28;
    const plotW = MAP_W - padX * 2;
    const padTop = 18;
    const plotH = 74;

    const points = days.map((d, i) => {
      const px = padX + (days.length > 1 ? (i / (days.length - 1)) * plotW : plotW / 2);
      const pySleep = padTop + plotH - ((d.altitudeM - minScale) / span) * plotH;
      const peakM = d.maxAltitudeM && d.maxAltitudeM > d.altitudeM ? d.maxAltitudeM : d.altitudeM;
      const pyPeak = padTop + plotH - ((peakM - minScale) / span) * plotH;
      return { x: px, ySleep: pySleep, yPeak: pyPeak, alt: d.altitudeM, peakAlt: peakM, day: d.day, shortName: d.shortName };
    });

    const sleepLine = points
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.ySleep.toFixed(1)}`)
      .join(' ');
    const areaPath = `${sleepLine} L ${points[points.length - 1].x.toFixed(1)} ${padTop + plotH} L ${points[0].x.toFixed(1)} ${padTop + plotH} Z`;

    return { points, sleepLine, areaPath, maxScale, minScale };
  }, [days]);

  if (!routeMap || !activeDay) return null;

  const activePeakM =
    activeDay.maxAltitudeM && activeDay.maxAltitudeM > activeDay.altitudeM
      ? activeDay.maxAltitudeM
      : activeDay.altitudeM;

  const handleTogglePlay = () => {
    if (!isPlaying && safeIdx >= days.length - 1) {
      onSelectDay(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    onSelectDay(Math.max(0, safeIdx - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    onSelectDay(Math.min(days.length - 1, safeIdx + 1));
  };

  return (
    <div className="td-map-card" aria-label="Interactive trek route map and elevation profile">
      <div className="td-map-head">
        <div>
          <span className="eyebrow">
            <Compass size={12} aria-hidden="true" /> Interactive Cartographic Route Map
          </span>
          <h3>{routeMap.subtitle}</h3>
        </div>

        <div className="td-map-controls" role="toolbar" aria-label="Route map controls">
          <button
            type="button"
            className={`td-map-btn ${isPlaying ? 'is-active' : ''}`}
            onClick={handleTogglePlay}
            title={isPlaying ? 'Pause route walkthrough' : 'Animate trail stage by stage'}
          >
            {isPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            <span>{isPlaying ? 'Pause' : 'Walk Route'}</span>
          </button>

          <div className="td-map-btn-group">
            <button
              type="button"
              className="td-map-icon-btn"
              onClick={handlePrev}
              disabled={safeIdx === 0}
              aria-label="Previous day on route map"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="td-map-day-readout tabular-nums">
              Day {String(activeDay.day).padStart(2, '0')} / {String(days.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="td-map-icon-btn"
              onClick={handleNext}
              disabled={safeIdx === days.length - 1}
              aria-label="Next day on route map"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="td-map-btn-group">
            <button
              type="button"
              className="td-map-icon-btn"
              onClick={() => setZoomIndex((z) => Math.max(0, z - 1))}
              disabled={zoomIndex === 0}
              aria-label="Zoom out map"
            >
              <ZoomOut size={15} />
            </button>
            <span className="td-map-zoom-label tabular-nums">{zoom.toFixed(1)}×</span>
            <button
              type="button"
              className="td-map-icon-btn"
              onClick={() => setZoomIndex((z) => Math.min(ZOOM_STEPS.length - 1, z + 1))}
              disabled={zoomIndex === ZOOM_STEPS.length - 1}
              aria-label="Zoom in map"
            >
              <ZoomIn size={15} />
            </button>
            {zoomIndex > 0 && (
              <button
                type="button"
                className="td-map-icon-btn"
                onClick={() => setZoomIndex(0)}
                aria-label="Reset map zoom"
              >
                <RotateCcw size={14} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Topographic SVG Route Canvas */}
      <div className="td-map-stage">
        <svg
          className="td-map-svg"
          viewBox={viewBoxStr}
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={`Interactive route map showing ${days.length} stages`}
        >
          <defs>
            <linearGradient id="tdMapBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F9FBFD" />
              <stop offset="55%" stopColor="#EFF4F9" />
              <stop offset="100%" stopColor="#E2ECF5" />
            </linearGradient>
            <linearGradient id="tdElevFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#275B89" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#275B89" stopOpacity="0.03" />
            </linearGradient>
            <pattern id="tdTopoGrid" width="46" height="46" patternUnits="userSpaceOnUse">
              <path d="M 46 0 L 0 0 0 46" fill="none" stroke="rgba(24, 54, 88, 0.06)" strokeWidth="1" />
            </pattern>
          </defs>

          <rect x="0" y="0" width={MAP_W} height={MAP_H} fill="url(#tdMapBg)" />
          <rect x="0" y="0" width={MAP_W} height={MAP_H} fill="url(#tdTopoGrid)" />

          {/* Subtle stylized topographic ridge contours */}
          <g fill="none" stroke="rgba(39, 91, 137, 0.13)" strokeWidth="1.2">
            <ellipse cx="460" cy="210" rx="390" ry="185" />
            <ellipse cx="475" cy="195" rx="315" ry="145" />
            <ellipse cx="510" cy="175" rx="235" ry="105" />
            <ellipse cx="565" cy="150" rx="150" ry="68" />
            <path d="M 40 390 Q 250 325 460 280 T 885 185" strokeDasharray="3 5" />
            <path d="M 45 120 Q 290 60 520 95 T 895 75" strokeDasharray="2 6" />
          </g>

          {/* Valley river corridor */}
          {routeMap.riverPath && (
            <path
              d={routeMap.riverPath}
              fill="none"
              stroke="rgba(39, 91, 137, 0.26)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )}

          {/* Surrounding Himalayan peak markers */}
          {routeMap.peaks?.map((peak) => (
            <g key={peak.name} transform={`translate(${peak.x}, ${peak.y})`} className="td-map-peak">
              <polygon points="0,-10 9,7 -9,7" fill="#183658" opacity="0.82" />
              <polygon points="0,-10 4,-2 -4,-2" fill="#F4F7FB" opacity="0.9" />
              <text y="19" textAnchor="middle" className="td-map-peak-name">
                {peak.name}
              </text>
              <text y="30" textAnchor="middle" className="td-map-peak-elev">
                {peak.elevation}
              </text>
            </g>
          ))}

          {/* Full planned route path */}
          <path
            d={fullPathD}
            fill="none"
            stroke="#275B89"
            strokeWidth="2.8"
            strokeOpacity="0.42"
            strokeDasharray="7 5"
            strokeLinecap="round"
          />

          {/* Progressed route highlight */}
          {safeIdx > 0 && (
            <path
              d={completedPathD}
              fill="none"
              stroke="#C93B38"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )}

          {/* Waypoint nodes */}
          {days.map((d, idx) => {
            const isSelected = idx === safeIdx;
            const isVisited = idx < safeIdx;
            const labelAbove = idx % 2 === 0;
            const labelDy = labelAbove ? -16 : 22;

            return (
              <g
                key={`${d.day}-${d.shortName}`}
                className={`td-map-node ${isSelected ? 'is-selected' : ''} ${isVisited ? 'is-visited' : ''}`}
                transform={`translate(${d.x}, ${d.y})`}
                onClick={() => {
                  setIsPlaying(false);
                  onSelectDay(idx);
                }}
                role="button"
                tabIndex={0}
                aria-label={`Select Day ${d.day}: ${d.shortName}, ${d.altitudeM} meters`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsPlaying(false);
                    onSelectDay(idx);
                  }
                }}
              >
                {/* Hit area */}
                <circle r="18" fill="transparent" />

                {/* Active pulse halo */}
                {isSelected && (
                  <>
                    <circle r="15" fill="rgba(201, 59, 56, 0.24)" className="td-map-pulse" />
                    <circle r="10" fill="none" stroke="#E3B63A" strokeWidth="2" />
                  </>
                )}

                {/* Acclimatization outer ring */}
                {d.isAcclimatization && !isSelected && (
                  <circle r="8.5" fill="none" stroke="#275B89" strokeWidth="1.6" strokeDasharray="2.5 2" />
                )}

                {/* Main node marker */}
                {d.isHighlight ? (
                  <polygon
                    points="0,-8 8,0 0,8 -8,0"
                    fill={isSelected ? '#E3B63A' : isVisited ? '#C93B38' : '#183658'}
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                ) : (
                  <circle
                    r={isSelected ? 7.2 : 5.2}
                    fill={isSelected ? '#E3B63A' : isVisited ? '#275B89' : '#FFFFFF'}
                    stroke={isSelected ? '#183658' : isVisited ? '#FFFFFF' : '#183658'}
                    strokeWidth="2"
                  />
                )}

                {/* Compact non-active label or full pill on active */}
                {!isSelected ? (
                  <text y={labelDy} textAnchor="middle" className="td-map-node-label">
                    {d.shortName}
                  </text>
                ) : (
                  <g transform={`translate(0, ${d.y < 120 ? 30 : -28})`} className="td-map-active-pill">
                    <rect x="-78" y="-14" width="156" height="24" rx="12" fill="#183658" />
                    <text y="2" textAnchor="middle" fill="#F4F7FB" className="td-map-pill-text">
                      D{d.day} · {d.shortName} ({d.maxAltitudeM || d.altitudeM}m)
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Compass & Corridor watermark inside SVG */}
          <g transform="translate(866, 48)" className="td-map-compass">
            <circle r="19" fill="rgba(249,251,253,0.92)" stroke="rgba(24,54,88,0.22)" />
            <polygon points="0,-13 3.5,0 0,-3 -3.5,0" fill="#C93B38" />
            <polygon points="0,13 3.5,0 0,3 -3.5,0" fill="#183658" opacity="0.45" />
            <text y="-22" textAnchor="middle" fontSize="9" fontWeight="700" fill="#183658">
              N
            </text>
          </g>
        </svg>

        {/* Legend badges overlaid cleanly on bottom-left of SVG */}
        <div className="td-map-legend" aria-hidden="true">
          <span><i className="dot start" /> Waypoint</span>
          <span><i className="dot highlight" /> High Pass / Summit</span>
          <span><i className="dot acclim" /> Acclimatization</span>
          <span><i className="dot trail" /> Completed Stage</span>
        </div>
      </div>

      {/* Synchronized Elevation Profile */}
      <div className="td-elev-strip">
        <div className="td-elev-head">
          <span>Elevation Profile (Sleep vs. Peak Altitude)</span>
          <span className="tabular-nums">
            Day {activeDay.day} Max: <strong>{activePeakM.toLocaleString()}m</strong> · Effective O₂:{' '}
            <strong>{formatO2(activePeakM)}%</strong>
          </span>
        </div>

        <svg
          className="td-elev-svg"
          viewBox={`0 0 ${MAP_W} 112`}
          preserveAspectRatio="none"
          role="img"
          aria-label="Synchronized elevation chart across itinerary days"
        >
          {/* Baseline reference lines */}
          <line x1="28" y1="92" x2={MAP_W - 28} y2="92" stroke="rgba(24,54,88,0.14)" strokeWidth="1" />
          <line x1="28" y1="54" x2={MAP_W - 28} y2="54" stroke="rgba(24,54,88,0.08)" strokeDasharray="3 4" />

          {elevationData.areaPath && <path d={elevationData.areaPath} fill="url(#tdElevFill)" />}
          {elevationData.sleepLine && (
            <path d={elevationData.sleepLine} fill="none" stroke="#275B89" strokeWidth="2.4" strokeLinecap="round" />
          )}

          {/* Vertical marker line at active day */}
          {elevationData.points[safeIdx] && (
            <line
              x1={elevationData.points[safeIdx].x}
              y1="14"
              x2={elevationData.points[safeIdx].x}
              y2="92"
              stroke="#C93B38"
              strokeWidth="1.6"
              strokeDasharray="3 2"
            />
          )}

          {elevationData.points.map((pt, i) => {
            const isSelected = i === safeIdx;
            const hasPeakSpike = pt.peakAlt > pt.alt + 120;
            return (
              <g
                key={pt.day}
                className="td-elev-point"
                onClick={() => {
                  setIsPlaying(false);
                  onSelectDay(i);
                }}
              >
                <rect x={pt.x - 14} y="6" width="28" height="100" fill="transparent" />
                {hasPeakSpike && (
                  <>
                    <line
                      x1={pt.x}
                      y1={pt.ySleep}
                      x2={pt.x}
                      y2={pt.yPeak}
                      stroke="#C93B38"
                      strokeWidth="1.5"
                      strokeDasharray="2 2"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.yPeak}
                      r={isSelected ? 4.5 : 3}
                      fill="#E3B63A"
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                    />
                  </>
                )}
                <circle
                  cx={pt.x}
                  cy={pt.ySleep}
                  r={isSelected ? 5.5 : 3.4}
                  fill={isSelected ? '#183658' : '#275B89'}
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                {(days.length <= 16 || i % 2 === 0 || isSelected) && (
                  <text
                    x={pt.x}
                    y="106"
                    textAnchor="middle"
                    className={`td-elev-daylabel ${isSelected ? 'is-selected' : ''}`}
                  >
                    D{pt.day}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Live Selected Day Telemetry Readout */}
      <div className="td-map-telemetry">
        <div className="td-map-telemetry-main">
          <div className="td-map-telemetry-title">
            <span className="td-day-badge">Day {String(activeDay.day).padStart(2, '0')}</span>
            <div>
              <h4>{activeDay.title}</h4>
              <p>{activeDay.summary}</p>
            </div>
          </div>

          <div className="td-map-telemetry-stats">
            <div>
              <Mountain size={14} aria-hidden="true" />
              <span>
                <small>Sleep / Max Alt</small>
                <strong>
                  {activeDay.altitudeM.toLocaleString()}m
                  {activeDay.maxAltitudeM && activeDay.maxAltitudeM > activeDay.altitudeM
                    ? ` (Peak ${activeDay.maxAltitudeM.toLocaleString()}m)`
                    : ''}
                </strong>
              </span>
            </div>
            <div>
              <Clock3 size={14} aria-hidden="true" />
              <span>
                <small>Walking Time</small>
                <strong>{activeDay.walkHours}</strong>
              </span>
            </div>
            <div>
              <Footprints size={14} aria-hidden="true" />
              <span>
                <small>Distance / Surface</small>
                <strong>{activeDay.distance}</strong>
              </span>
            </div>
            <div>
              <BedDouble size={14} aria-hidden="true" />
              <span>
                <small>Overnight Stay</small>
                <strong>{activeDay.lodging}</strong>
              </span>
            </div>
            <div>
              <Utensils size={14} aria-hidden="true" />
              <span>
                <small>Meals Included</small>
                <strong>{activeDay.meals}</strong>
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-outline td-jump-day-btn"
          onClick={() => onJumpToDayDetails(safeIdx)}
        >
          <span>Full Day {activeDay.day} Brief</span>
          <ArrowDown size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default InteractiveRouteMap;
