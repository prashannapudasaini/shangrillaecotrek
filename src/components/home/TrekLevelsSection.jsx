import { useId, useMemo, useState } from 'react';
import { Link } from 'wouter';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Footprints,
  MessageCircle,
  Mountain,
  Plus,
  UserRound,
} from 'lucide-react';
import { treks } from '../../data/treks';
import {
  DIFFICULTY_LEVELS,
  DIFFICULTY_ORDER,
  getTrekLevelKey,
  parseAltitudeMeters,
  parseDays,
  parsePriceNumber,
} from '../../data/nepalAtlasData';
import { ScrollTrigger } from '../../lib/gsapConfig';

const ALTITUDE_TICKS = [2000, 3000, 4000, 5000];
const SCALE_MIN = 1000;
const SCALE_SPAN = 5500;

function altPercent(meters) {
  return Math.min(98, Math.max(2, ((meters - SCALE_MIN) / SCALE_SPAN) * 100));
}

function formatDayRange(minDays, maxDays) {
  return minDays === maxDays ? `${minDays}` : `${minDays} to ${maxDays}`;
}

function LevelDots({ count, color }) {
  return (
    <span className="tl-dots" aria-label={`Level ${count} of 4`} role="img">
      {[1, 2, 3, 4].map((step) => (
        <span
          key={step}
          className="tl-dot-pip"
          style={{
            backgroundColor: step <= count ? color : 'rgba(255, 255, 255, 0.26)',
          }}
        />
      ))}
    </span>
  );
}

function AltitudePlot({ group, tone, hoveredSlug }) {
  const isDark = tone === 'dark';
  const accent = isDark ? group.def.colorOnDark : group.def.color;
  const leftPct = altPercent(group.minAlt);
  const widthPct = Math.max(2, altPercent(group.maxAlt) - leftPct);

  return (
    <figure className="tl-alt-plot">
      <figcaption className="tl-alt-caption">
        <Mountain size={14} aria-hidden="true" />
        <span>Highest point of each trek</span>
      </figcaption>
      <div className="tl-alt-track" aria-hidden="true">
        <div className="tl-alt-line" />
        <div
          className="tl-alt-range"
          style={{
            left: `${leftPct}%`,
            width: `${widthPct}%`,
            backgroundColor: accent,
          }}
        />
        {group.treks.map((item) => {
          const isActive = hoveredSlug === item.id;
          return (
            <span
              key={item.id}
              title={`${item.shortTitle}: ${item.altMeters.toLocaleString('en-US')} m`}
              className={`tl-alt-node ${isActive ? 'is-active' : ''}`}
              style={{
                left: `${altPercent(item.altMeters)}%`,
                backgroundColor: accent,
              }}
            />
          );
        })}
      </div>
      <div className="tl-alt-ticks" aria-hidden="true">
        {ALTITUDE_TICKS.map((tick) => (
          <span key={tick} style={{ left: `${altPercent(tick)}%` }}>
            {tick.toLocaleString('en-US')} m
          </span>
        ))}
      </div>
    </figure>
  );
}

function LevelDetailsLeft({ group, tone, hoveredSlug }) {
  const { def } = group;
  const isDark = tone === 'dark';
  const iconColor = isDark ? def.colorOnDark : def.color;
  const topTrek = group.treks[0];
  const whatsappText = `Hi Shangrilla Eco Trek! I'm looking at ${def.label.toLowerCase()} treks${
    topTrek ? ` like the ${topTrek.shortTitle}` : ''
  }. Can you help me check if this level is right for me?`;
  const whatsappHref = `https://wa.me/9779851142116?text=${encodeURIComponent(whatsappText)}`;

  const bullets = [
    { Icon: Clock, text: def.hours },
    { Icon: Footprints, text: def.ground },
    { Icon: UserRound, text: def.who },
  ];

  const stats = [
    { label: 'Days', value: formatDayRange(group.minDays, group.maxDays) },
    { label: 'Highest', value: `${group.maxAlt.toLocaleString('en-US')} m` },
    { label: 'From', value: `$${group.fromPrice.toLocaleString('en-US')}` },
  ];

  return (
    <div className={`tl-info-col ${isDark ? 'is-dark' : 'is-light'}`}>
      {isDark && (
        <>
          <div className="tl-level-kicker">
            <LevelDots count={def.n} color={def.colorOnDark} />
            <span>Level {def.n} of 4</span>
          </div>
          <h3 className="tl-panel-title">{def.label}</h3>
        </>
      )}

      <ul className="tl-bullets">
        {bullets.map(({ Icon, text }) => (
          <li key={text}>
            <Icon size={16} style={{ color: iconColor }} aria-hidden="true" />
            <span>{text}</span>
          </li>
        ))}
      </ul>

      <dl className="tl-stats-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="tl-stat-box">
            <dt>{stat.label}</dt>
            <dd className="tabular-nums">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <AltitudePlot group={group} tone={tone} hoveredSlug={hoveredSlug} />

      <div className="tl-cta-row">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="tl-ask-btn"
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>Is this my level? Ask a guide</span>
        </a>
        <span className="tl-reply-note">Free, reply within 24 hours</span>
      </div>
    </div>
  );
}

function LevelTreksList({ group, tone, onHoverSlug }) {
  const isDark = tone === 'dark';
  const featuredId = group.treks[0]?.id;

  return (
    <div className={`tl-list-col ${isDark ? 'is-dark' : 'is-light'}`}>
      <p className="tl-list-kicker">
        {group.treks.length} {group.treks.length === 1 ? 'trek' : 'treks'} at this level
      </p>
      <ul className="tl-trek-rows">
        {group.treks.map((item) => (
          <li key={item.id}>
            <Link
              to={`/treks/${item.id}`}
              className="tl-trek-row"
              onMouseEnter={() => onHoverSlug(item.id)}
              onMouseLeave={() => onHoverSlug(null)}
              onFocus={() => onHoverSlug(item.id)}
              onBlur={() => onHoverSlug(null)}
            >
              <span className="tl-row-main">
                <span className="tl-row-title">{item.shortTitle}</span>
                <span className="tl-row-meta tabular-nums">
                  <span>
                    {item.days} days · {item.altMeters.toLocaleString('en-US')} m · {item.region}
                  </span>
                  {item.id === featuredId && group.treks.length > 1 && (
                    <span className="tl-row-badge">Most reviewed</span>
                  )}
                </span>
              </span>
              <span className="tl-row-price tabular-nums">
                <small>from</small>
                <strong>${item.priceNum.toLocaleString('en-US')}</strong>
              </span>
              <ArrowRight className="tl-row-arrow" size={16} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const TrekLevelsSection = () => {
  const sectionId = useId();
  const [openDesktop, setOpenDesktop] = useState('Challenging');
  const [openMobile, setOpenMobile] = useState('Challenging');
  const [hoveredSlug, setHoveredSlug] = useState(null);

  const groups = useMemo(() => {
    return DIFFICULTY_ORDER.map((key) => {
      const def = DIFFICULTY_LEVELS[key];
      const matching = treks
        .filter((trek) => getTrekLevelKey(trek) === key)
        .map((trek) => ({
          ...trek,
          days: parseDays(trek),
          priceNum: parsePriceNumber(trek),
          altMeters: parseAltitudeMeters(trek),
        }))
        .sort((a, b) => b.altMeters - a.altMeters || a.days - b.days);

      if (matching.length === 0) return null;

      return {
        def,
        treks: matching,
        minDays: Math.min(...matching.map((t) => t.days)),
        maxDays: Math.max(...matching.map((t) => t.days)),
        minAlt: Math.min(...matching.map((t) => t.altMeters)),
        maxAlt: Math.max(...matching.map((t) => t.altMeters)),
        fromPrice: Math.min(...matching.map((t) => t.priceNum)),
      };
    }).filter(Boolean);
  }, []);

  const handleMobileToggle = (key) => {
    setOpenMobile((prev) => (prev === key ? null : key));
    window.setTimeout(() => ScrollTrigger.refresh(), 120);
  };

  return (
    <section className="tl-section" aria-labelledby={`${sectionId}-title`}>
      <div className="site-container">
        <div className="tl-header">
          <div className="tl-header-copy">
            <span className="eyebrow">Every trek, by level</span>
            <h2 id={`${sectionId}-title`} className="tl-heading">
              How hard do you want it?
            </h2>
            <p className="tl-lead">
              {treks.length} treks in four levels. Open one to see how long the days are,
              how high you go, and every trek that fits.
            </p>
          </div>

          <ol className="tl-step-switcher" aria-label="Switch trekking level">
            {groups.map((group) => {
              const isActive = group.def.key === openDesktop;
              return (
                <li key={group.def.key}>
                  <button
                    type="button"
                    className={`tl-step-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setOpenDesktop(group.def.key)}
                    aria-pressed={isActive}
                  >
                    <span
                      className="tl-step-bar"
                      style={{
                        height: `${14 + 12 * group.def.n}px`,
                        backgroundColor: isActive ? group.def.color : 'rgba(24, 54, 88, 0.12)',
                      }}
                    />
                    <span className="tl-step-label">{group.def.label}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Desktop 4-panel horizontal expanding photo accordion */}
        <div className="tl-desktop-deck">
          {groups.map((group) => {
            const isOpen = group.def.key === openDesktop;
            const panelId = `${sectionId}-panel-${group.def.key}`;
            return (
              <div
                key={group.def.key}
                className={`tl-panel ${isOpen ? 'is-open' : 'is-closed'}`}
              >
                <img
                  src={group.def.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="tl-panel-bg"
                />
                <div className="tl-panel-scrim" aria-hidden="true" />

                {isOpen ? (
                  <div
                    id={panelId}
                    role="region"
                    aria-label={`${group.def.label} treks`}
                    className="tl-panel-body"
                  >
                    <LevelDetailsLeft
                      group={group}
                      tone="dark"
                      hoveredSlug={hoveredSlug}
                    />
                    <LevelTreksList
                      group={group}
                      tone="dark"
                      onHoverSlug={setHoveredSlug}
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    className="tl-panel-trigger"
                    onClick={() => {
                      setHoveredSlug(null);
                      setOpenDesktop(group.def.key);
                    }}
                    aria-expanded="false"
                    aria-label={`${group.def.label} treks, level ${group.def.n} of 4: ${group.treks.length} treks up to ${group.maxAlt.toLocaleString('en-US')} m. Show details`}
                  >
                    <span className="tl-collapsed-top">
                      <span className="tl-collapsed-num tabular-nums">
                        0{group.def.n}
                      </span>
                      <span className="tl-collapsed-plus" aria-hidden="true">
                        <Plus size={16} />
                      </span>
                    </span>
                    <span className="tl-collapsed-bottom">
                      <LevelDots count={group.def.n} color={group.def.colorOnDark} />
                      <span className="tl-collapsed-title">{group.def.label}</span>
                      <span className="tl-collapsed-meta tabular-nums">
                        {group.treks.length} {group.treks.length === 1 ? 'trek' : 'treks'}
                        <small>up to {group.maxAlt.toLocaleString('en-US')} m</small>
                      </span>
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet stacked photo-header accordion */}
        <div className="tl-mobile-deck">
          {groups.map((group) => {
            const isOpen = group.def.key === openMobile;
            const mobilePanelId = `${sectionId}-mobile-${group.def.key}`;
            return (
              <div key={group.def.key} className="tl-mobile-card">
                <h3 className="tl-mobile-heading">
                  <button
                    type="button"
                    className="tl-mobile-trigger"
                    aria-expanded={isOpen}
                    aria-controls={mobilePanelId}
                    onClick={() => handleMobileToggle(group.def.key)}
                  >
                    <img
                      src={group.def.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="tl-mobile-bg"
                    />
                    <span className="tl-mobile-scrim" aria-hidden="true" />
                    <span className="tl-mobile-trigger-inner">
                      <span className="tl-mobile-trigger-copy">
                        <LevelDots count={group.def.n} color={group.def.colorOnDark} />
                        <span className="tl-mobile-title">{group.def.label}</span>
                        <span className="tl-mobile-sub tabular-nums">
                          {group.treks.length} treks ·{' '}
                          {formatDayRange(group.minDays, group.maxDays)} days · up to{' '}
                          {group.maxAlt.toLocaleString('en-US')} m
                        </span>
                      </span>
                      <span className="tl-mobile-chevron" aria-hidden="true">
                        <ChevronDown
                          size={20}
                          className={isOpen ? 'is-rotated' : ''}
                        />
                      </span>
                    </span>
                  </button>
                </h3>
                <div
                  id={mobilePanelId}
                  hidden={!isOpen}
                  className="tl-mobile-body"
                >
                  <LevelDetailsLeft
                    group={group}
                    tone="light"
                    hoveredSlug={hoveredSlug}
                  />
                  <LevelTreksList
                    group={group}
                    tone="light"
                    onHoverSlug={setHoveredSlug}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="tl-footer">
          <p>
            Each trek page uses these same four levels, with a day-by-day altitude chart
            that shows every climb.
          </p>
          <div className="tl-footer-links">
            <Link to="/treks" className="tl-footer-link">
              <span>See all {treks.length} treks on the map</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrekLevelsSection;
