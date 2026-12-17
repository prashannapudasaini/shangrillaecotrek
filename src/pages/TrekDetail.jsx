import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useRoute } from 'wouter';
import {
  Activity,
  ArrowUpRight,
  BedDouble,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock3,
  Compass,
  Eye,
  FileCheck2,
  Footprints,
  HelpCircle,
  Home,
  Info,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Thermometer,
  TrendingUp,
  Users,
  Utensils,
  X,
  XCircle,
} from 'lucide-react';
import { getTrekById, treks } from '../data/treks';
import { getEnrichedTrek } from '../data/trekDetailsData';
import { getGoogleReviewsByTrek } from '../data/googleReviews';
import SEO from '../components/SEO';
import TrekSubNav, { SUBNAV_ITEMS } from '../components/trek/TrekSubNav';
import TrekMediaGallery from '../components/trek/TrekMediaGallery';
import InteractiveRouteMap from '../components/trek/InteractiveRouteMap';
import TrekCard from '../components/shared/TrekCard';
import GoogleGIcon from '../components/shared/GoogleGIcon';

const STATUS_LABELS = {
  prime: 'Prime',
  good: 'Good',
  caution: 'Cold / Crisp',
  avoid: 'Off-Season',
};

const formatDateShort = (isoStr) => {
  const d = new Date(`${isoStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoStr;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const TrekDetail = () => {
  const [, params] = useRoute('/treks/:id');
  const rawTrek = getTrekById(params?.id);
  const trek = useMemo(() => getEnrichedTrek(rawTrek), [rawTrek]);

  const [activeSection, setActiveSection] = useState('overview');
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [expandedDays, setExpandedDays] = useState(() => new Set([0]));
  const [seasonFilter, setSeasonFilter] = useState('All');
  const [selectedDeparture, setSelectedDeparture] = useState(null);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [checkedGear, setCheckedGear] = useState(() => new Set());

  const mapContainerRef = useRef(null);
  const dayRefs = useRef([]);
  const programmaticScrollRef = useRef(false);

  // Reset per-trek UI state when route changes
  useEffect(() => {
    setActiveSection('overview');
    setActiveDayIndex(0);
    setExpandedDays(new Set([0]));
    setSeasonFilter('All');
    setSelectedDeparture(null);
    setOpenFaqIndex(0);
    setCheckedGear(new Set());
  }, [trek.id]);

  // Keep selected day expanded smoothly when user interacts on the map
  const handleSelectDayFromMap = useCallback((updater) => {
    setActiveDayIndex((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      setExpandedDays((curr) => {
        const copy = new Set(curr);
        copy.add(next);
        return copy;
      });
      return next;
    });
  }, []);

  // Scroll-spy for the 6 sticky sub-header sections
  useEffect(() => {
    const ids = SUBNAV_ITEMS.map((item) => item.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const visibleRatios = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        if (programmaticScrollRef.current) return;
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = null;
        let bestScore = 0;
        ids.forEach((id) => {
          const el = document.getElementById(id);
          if (!el) return;
          const rect = el.getBoundingClientRect();
          // Prefer whichever section's header sits cleanly near the reading zone below sticky nav
          if (rect.top <= 165 && rect.bottom > 110) {
            bestId = id;
            bestScore = 10;
          } else {
            const ratio = visibleRatios.get(id) || 0;
            if (ratio > bestScore) {
              bestScore = ratio;
              bestId = id;
            }
          }
        });

        if (bestId) setActiveSection(bestId);
      },
      {
        rootMargin: '-88px 0px -45% 0px',
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollSpy = () => {
      if (programmaticScrollRef.current) return;
      const offset = 140;
      let current = ids[0];
      for (let i = 0; i < ids.length; i += 1) {
        const el = document.getElementById(ids[i]);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = ids[i];
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = ids[ids.length - 1];
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollSpy);
    };
  }, [trek.id]);

  const handleSelectSection = useCallback((sectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (!target) return;

    programmaticScrollRef.current = true;
    const top = target.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top, behavior: 'smooth' });
    window.setTimeout(() => {
      programmaticScrollRef.current = false;
    }, 650);
  }, []);

  const handleJumpToDayDetails = useCallback((dayIdx) => {
    setExpandedDays((curr) => {
      const next = new Set(curr);
      next.add(dayIdx);
      return next;
    });
    const el = dayRefs.current[dayIdx];
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const handlePinDayOnMap = useCallback((dayIdx) => {
    setActiveDayIndex(dayIdx);
    const mapEl = mapContainerRef.current;
    if (mapEl) {
      const top = mapEl.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }, []);

  const toggleDayExpand = (dayIdx) => {
    setActiveDayIndex(dayIdx);
    setExpandedDays((curr) => {
      const next = new Set(curr);
      if (next.has(dayIdx)) next.delete(dayIdx);
      else next.add(dayIdx);
      return next;
    });
  };

  const allExpanded = expandedDays.size === trek.routeMap.days.length;
  const toggleAllDays = () => {
    if (allExpanded) {
      setExpandedDays(new Set([activeDayIndex]));
    } else {
      setExpandedDays(new Set(trek.routeMap.days.map((_, i) => i)));
    }
  };

  const toggleGearItem = (key) => {
    setCheckedGear((curr) => {
      const next = new Set(curr);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const departureSeasons = useMemo(
    () => ['All', ...Array.from(new Set(trek.departures.map((d) => d.season)))],
    [trek.departures]
  );

  const visibleDepartures = useMemo(
    () =>
      seasonFilter === 'All'
        ? trek.departures
        : trek.departures.filter((d) => d.season === seasonFilter),
    [trek.departures, seasonFilter]
  );

  const totalGearItems =
    trek.packingDetailed.clothing.length +
    trek.packingDetailed.gear.length +
    trek.packingDetailed.essentials.length;

  const relatedTreks = useMemo(() => {
    const sameRegion = treks.filter((t) => t.id !== trek.id && t.region === trek.region);
    const others = treks.filter((t) => t.id !== trek.id && t.region !== trek.region);
    return [...sameRegion, ...others].slice(0, 3);
  }, [trek.id, trek.region]);

  const contactHref = selectedDeparture
    ? `/contact?trek=${encodeURIComponent(trek.id)}&date=${encodeURIComponent(selectedDeparture.startDate)}`
    : `/contact?trek=${encodeURIComponent(trek.id)}`;

  return (
    <main className="td-page">
      <SEO
        title={`${trek.shortTitle} in Nepal`}
        description={`${trek.duration} ${trek.shortTitle} with Shangrilla Eco Trek. Explore detailed itinerary, interactive route map, seasons, departure dates, FAQs, and transparent pricing.`}
        path={`/treks/${trek.id}`}
      />

      {/* Full-bleed Trek Hero */}
      <section className="detail-hero td-hero">
        <img src={trek.image} alt={`${trek.shortTitle} trekking landscape`} />
        <div className="site-container detail-hero-content td-hero-content">
          <nav className="td-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to="/destinations">Destinations</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <Link to="/treks">{trek.region} Region</Link>
            <ChevronRight size={13} aria-hidden="true" />
            <span>{trek.shortTitle}</span>
          </nav>

          <span className="eyebrow">{trek.region} region · {trek.routeMap.totalDistanceKm}</span>
          <h1>{trek.title}</h1>
          <p className="td-hero-desc">{trek.description}</p>

          <div className="detail-meta">
            <span><Clock3 size={15} aria-hidden="true" /> {trek.duration}</span>
            <span><TrendingUp size={15} aria-hidden="true" /> Max Alt: {trek.altitude}</span>
            <span><ShieldCheck size={15} aria-hidden="true" /> {trek.difficulty}</span>
            <span><Sun size={15} aria-hidden="true" /> Best: {trek.bestSeason}</span>
            <span><Star size={15} aria-hidden="true" /> {trek.reviewSummary.rating} / 5 ({trek.reviewSummary.totalCount} reviews)</span>
          </div>
        </div>
      </section>

      {/* Sticky Scrolled Sub-Header */}
      <TrekSubNav
        trek={trek}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        selectedDeparture={selectedDeparture}
      />

      {/* Main Editorial Content Body */}
      <div className="td-body">
        <div className="site-container td-layout">
          <div className="td-main">
            {/* ==================== 01. OVERVIEW ==================== */}
            <section id="overview" className="td-section td-card">
              <div className="td-section-head">
                <span className="eyebrow">01 · Overview, Seasons &amp; Departure Dates</span>
                <h2>Inside the {trek.shortTitle}</h2>
              </div>

              <div className="td-prose">
                <p>{trek.overview}</p>
                <p>{trek.routeSummary}</p>
              </div>

              {/* Comprehensive Quick Facts Grid */}
              <div className="td-facts-grid" aria-label="Trip specifications">
                <div className="td-fact">
                  <Clock3 size={18} className="td-fact-icon" aria-hidden="true" />
                  <div>
                    <small>Duration</small>
                    <strong>{trek.duration}</strong>
                  </div>
                </div>
                <div className="td-fact">
                  <TrendingUp size={18} className="td-fact-icon" aria-hidden="true" />
                  <div>
                    <small>Max Altitude</small>
                    <strong>{trek.altitude} (Sleep {trek.routeMap.highestSleepM.toLocaleString()}m)</strong>
                  </div>
                </div>
                <div className="td-fact">
                  <Activity size={18} className="td-fact-icon" aria-hidden="true" />
                  <div>
                    <small>Grade &amp; Walking</small>
                    <strong>{trek.quickStats.tripGrade}</strong>
                  </div>
                </div>
                <div className="td-fact">
                  <Footprints size={18} className="td-fact-icon" aria-hidden="true" />
                  <div>
                    <small>Daily Pace</small>
                    <strong>{trek.quickStats.walkAverage}</strong>
                  </div>
                </div>
                <div className="td-fact">
                  <Users size={18} className="td-fact-icon" aria-hidden="true" />
                  <div>
                    <small>Group Size</small>
                    <strong>{trek.quickStats.groupSize}</strong>
                  </div>
                </div>
                <div className="td-fact">
                  <MapPin size={18} className="td-fact-icon" aria-hidden="true" />
                  <div>
                    <small>Start / Finish</small>
                    <strong>{trek.quickStats.startEnd}</strong>
                  </div>
                </div>
                <div className="td-fact">
                  <Home size={18} className="td-fact-icon" aria-hidden="true" />
                  <div>
                    <small>Accommodation</small>
                    <strong>{trek.accommodation}</strong>
                  </div>
                </div>
                <div className="td-fact">
                  <Compass size={18} className="td-fact-icon" aria-hidden="true" />
                  <div>
                    <small>Leadership Ratio</small>
                    <strong>{trek.quickStats.guideRatio}</strong>
                  </div>
                </div>
              </div>

              {/* Key Highlights */}
              <div className="td-subsection">
                <h3 className="td-subhead">
                  <Sparkles size={18} aria-hidden="true" /> Route Highlights
                </h3>
                <ul className="td-highlights">
                  {trek.highlights.map((highlight) => (
                    <li key={highlight}>
                      <CheckCircle2 size={17} aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Best Seasons & 12-Month Suitability */}
              <div className="td-subsection">
                <div className="td-subhead-row">
                  <div>
                    <h3 className="td-subhead">
                      <Sun size={18} aria-hidden="true" /> Trekking Seasons &amp; Monthly Climate Guide
                    </h3>
                    <p className="td-subhead-note">
                      Best window: <strong>{trek.bestSeason}</strong>. Month-by-month trail &amp; sky suitability below.
                    </p>
                  </div>
                  <div className="td-month-legend" aria-hidden="true">
                    <span><i className="prime" /> Prime</span>
                    <span><i className="good" /> Good</span>
                    <span><i className="caution" /> Cold</span>
                    <span><i className="avoid" /> Off-Season</span>
                  </div>
                </div>

                <div className="td-month-bar" role="list" aria-label="12-month trekking suitability calendar">
                  {trek.months.map((m) => (
                    <div key={m.month} role="listitem" className={`td-month-cell is-${m.status}`}>
                      <span className="td-month-name">{m.month}</span>
                      <span className="td-month-status">{STATUS_LABELS[m.status]}</span>
                    </div>
                  ))}
                </div>

                <div className="td-seasons-grid">
                  {trek.seasons.map((season) => (
                    <article key={season.id} className="td-season-card">
                      <div className="td-season-top">
                        <div>
                          <small>{season.months}</small>
                          <h4>{season.title}</h4>
                        </div>
                        <span className={`td-season-badge is-${season.id}`}>{season.rating}</span>
                      </div>
                      <p className="td-season-summary">{season.summary}</p>
                      <div className="td-season-metrics">
                        <div>
                          <Thermometer size={14} aria-hidden="true" />
                          <span>Day: <strong>{season.dayTemp}</strong> · Night: <strong>{season.nightTemp}</strong></span>
                        </div>
                        <div>
                          <Eye size={14} aria-hidden="true" />
                          <span>{season.visibility}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              {/* Upcoming Departure Dates */}
              <div className="td-subsection">
                <div className="td-subhead-row">
                  <div>
                    <h3 className="td-subhead">
                      <CalendarDays size={18} aria-hidden="true" /> Upcoming 2026–2027 Dates &amp; Availability
                    </h3>
                    <p className="td-subhead-note">
                      Join a small guided departure below or request custom dates for a private trip any week in season.
                    </p>
                  </div>
                  <div className="td-date-filters" role="group" aria-label="Filter departures by season">
                    {departureSeasons.map((season) => (
                      <button
                        key={season}
                        type="button"
                        className={`td-filter-pill ${seasonFilter === season ? 'is-active' : ''}`}
                        onClick={() => setSeasonFilter(season)}
                      >
                        {season}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="td-departures-list">
                  {visibleDepartures.map((dep) => {
                    const isPicked = selectedDeparture?.id === dep.id;
                    return (
                      <div
                        key={dep.id}
                        className={`td-dep-row ${isPicked ? 'is-picked' : ''}`}
                      >
                        <div className="td-dep-dates">
                          <span className="td-dep-season">{dep.season}</span>
                          <strong>
                            {formatDateShort(dep.startDate)} – {formatDateShort(dep.endDate)}
                          </strong>
                          <small>{trek.duration} · {dep.groupSize}</small>
                        </div>

                        <div className="td-dep-status">
                          <span
                            className={`td-status-badge ${
                              dep.status === 'Filling Fast'
                                ? 'is-fast'
                                : dep.status === 'Guaranteed'
                                  ? 'is-guaranteed'
                                  : 'is-open'
                            }`}
                          >
                            {dep.status}
                          </span>
                          <small>{dep.spotsLeft} spots left</small>
                        </div>

                        <div className="td-dep-action">
                          <div className="td-dep-price tabular-nums">{dep.price}</div>
                          <button
                            type="button"
                            className={`btn ${isPicked ? 'btn-primary' : 'btn-outline'} td-dep-select-btn`}
                            onClick={() => setSelectedDeparture(isPicked ? null : dep)}
                          >
                            {isPicked ? (
                              <>
                                <Check size={14} aria-hidden="true" /> Selected
                              </>
                            ) : (
                              'Select Date'
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="td-private-note">
                  <Calendar size={18} aria-hidden="true" />
                  <div>
                    <strong>Prefer private dates or a customized itinerary?</strong>
                    <p>
                      Every route can be run privately on any date you choose, adjusted for slower pacing, extra acclimatization, upgraded lodges, or helicopter sectors.
                    </p>
                  </div>
                  <Link to={`/contact?trek=${encodeURIComponent(trek.id)}&mode=private`} className="text-link">
                    Request Custom Dates <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>

              {/* Essential Field Notes */}
              <div className="td-subsection">
                <h3 className="td-subhead">
                  <Info size={18} aria-hidden="true" /> Field Preparation, Altitude &amp; Mountain Care
                </h3>
                <div className="td-field-notes">
                  <div className="td-field-note">
                    <h4>Physical Requirements</h4>
                    <p>{trek.physicalRequirements}</p>
                  </div>
                  <div className="td-field-note">
                    <h4>Altitude &amp; Acclimatization Protocol</h4>
                    <p>{trek.altitudeConsiderations}</p>
                  </div>
                  <div className="td-field-note">
                    <h4>Meals &amp; Teahouse Standards</h4>
                    <p>
                      {trek.food} Accommodation is in family-run {trek.accommodation.toLowerCase()} with twin rooms and warm stove-heated communal dining halls.
                    </p>
                  </div>
                  <div className="td-field-note">
                    <h4>Transport &amp; Required Permits</h4>
                    <p>
                      {trek.transport}. Required documentation covers {trek.permits.toLowerCase()}. Shangrilla Eco Trek handles every permit stamp ahead of trailhead arrival.
                    </p>
                  </div>
                  <div className="td-field-note is-full">
                    <h4>Responsible Himalayan Travel</h4>
                    <p>{trek.responsibleTravel}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* ==================== 02. MEDIA ==================== */}
            <section id="media" className="td-section td-card">
              <div className="td-section-head">
                <span className="eyebrow">02 · Visual Field Dispatch</span>
                <h2>Trail Photographs &amp; Mountain Film</h2>
                <p className="td-section-sub">
                  Scenes captured across the {trek.region} corridor—click any frame to open high-resolution inspection with trail context.
                </p>
              </div>
              <TrekMediaGallery
                gallery={trek.gallery}
                video={trek.video}
                trekTitle={trek.shortTitle}
              />
            </section>

            {/* ==================== 03. ITINERARY + INTERACTIVE MAP ==================== */}
            <section id="itinerary" className="td-section td-card">
              <div className="td-section-head">
                <span className="eyebrow">03 · Route Map &amp; Day-by-Day Plan</span>
                <h2>Interactive Route Map &amp; {trek.duration} Itinerary</h2>
                <p className="td-section-sub">
                  Click any waypoint pin, use <strong>Walk Route</strong>, or tap an elevation node below to inspect altitude, walking hours, and overnight stages—synced live with each day’s breakdown.
                </p>
              </div>

              <div ref={mapContainerRef} className="td-map-wrapper">
                <InteractiveRouteMap
                  routeMap={trek.routeMap}
                  activeDayIndex={activeDayIndex}
                  onSelectDay={handleSelectDayFromMap}
                  onJumpToDayDetails={handleJumpToDayDetails}
                />
              </div>

              <div className="td-itin-toolbar">
                <div>
                  <h3>Detailed Day-by-Day Trail Breakdown</h3>
                  <span>
                    {trek.routeMap.days.length} stages · Peak elevation {trek.routeMap.highestPointM.toLocaleString()}m
                  </span>
                </div>
                <button type="button" className="td-expand-all-btn" onClick={toggleAllDays}>
                  {allExpanded ? 'Collapse All Days' : 'Expand All Days'}
                </button>
              </div>

              <div className="td-itinerary-list">
                {trek.routeMap.days.map((day, idx) => {
                  const isExpanded = expandedDays.has(idx);
                  const isActiveMapDay = activeDayIndex === idx;
                  const peakDisplay =
                    day.maxAltitudeM && day.maxAltitudeM > day.altitudeM
                      ? `Sleep ${day.altitudeM.toLocaleString()}m · Max ${day.maxAltitudeM.toLocaleString()}m`
                      : `${day.altitudeM.toLocaleString()}m`;

                  return (
                    <article
                      key={`${day.day}-${day.title}`}
                      ref={(el) => {
                        dayRefs.current[idx] = el;
                      }}
                      className={`td-day-card ${isActiveMapDay ? 'is-map-active' : ''} ${isExpanded ? 'is-expanded' : ''}`}
                    >
                      <button
                        type="button"
                        className="td-day-trigger"
                        onClick={() => toggleDayExpand(idx)}
                        aria-expanded={isExpanded}
                      >
                        <div className="td-day-num">
                          <small>Day</small>
                          <strong className="tabular-nums">{String(day.day).padStart(2, '0')}</strong>
                        </div>

                        <div className="td-day-heading">
                          <div className="td-day-badges">
                            {day.isAcclimatization && (
                              <span className="td-tag is-acclim">Acclimatization</span>
                            )}
                            {day.isHighlight && (
                              <span className="td-tag is-highlight">Key Objective / Pass</span>
                            )}
                          </div>
                          <h4>{day.title}</h4>
                          <div className="td-day-meta">
                            <span><Mountain size={13} aria-hidden="true" /> {peakDisplay}</span>
                            <span><Clock3 size={13} aria-hidden="true" /> {day.walkHours}</span>
                            <span><Footprints size={13} aria-hidden="true" /> {day.distance}</span>
                          </div>
                        </div>

                        <span className={`td-day-chevron ${isExpanded ? 'is-open' : ''}`} aria-hidden="true">
                          <ChevronDown size={19} />
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="td-day-body">
                          <p className="td-day-summary">{day.summary}</p>
                          <p className="td-day-details">{day.details}</p>

                          <div className="td-day-footer">
                            <div className="td-day-pills">
                              <span><BedDouble size={14} aria-hidden="true" /> <strong>Stay:</strong> {day.lodging}</span>
                              <span><Utensils size={14} aria-hidden="true" /> <strong>Meals:</strong> {day.meals}</span>
                              <span><Compass size={14} aria-hidden="true" /> <strong>Terrain:</strong> {day.terrain}</span>
                            </div>

                            <button
                              type="button"
                              className="td-pin-map-btn"
                              onClick={() => handlePinDayOnMap(idx)}
                            >
                              <MapPin size={13} aria-hidden="true" /> Focus on Map
                            </button>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </section>

            {/* ==================== 04. FAQs ==================== */}
            <section id="faqs" className="td-section td-card">
              <div className="td-section-head">
                <span className="eyebrow">04 · Practical Questions Answered</span>
                <h2>Frequently Asked Questions</h2>
                <p className="td-section-sub">
                  Straightforward field answers specifically for the {trek.shortTitle}.
                </p>
              </div>

              <div className="td-faq-list">
                {trek.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.q} className={`td-faq-item ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="td-faq-trigger"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                      >
                        <div>
                          <span className="td-faq-cat">{faq.category}</span>
                          <h3>{faq.q}</h3>
                        </div>
                        <ChevronDown
                          size={18}
                          className={`td-faq-icon ${isOpen ? 'is-open' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="td-faq-answer">
                          <p>{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="td-faq-cta">
                <HelpCircle size={18} aria-hidden="true" />
                <div>
                  <strong>Need medical, flight, or solo-travel advice tailored to your dates?</strong>
                  <p>Speak directly with our Kathmandu trip planners—no call centers.</p>
                </div>
                <Link to={contactHref} className="btn btn-primary">
                  Ask a Trail Guide <ArrowUpRight size={15} />
                </Link>
              </div>
            </section>

            {/* ==================== 05. REVIEWS ==================== */}
            <section id="reviews" className="td-section td-card">
              <div className="td-section-head">
                <span className="eyebrow td-google-kicker">
                  <GoogleGIcon size={14} /> 05 · Google Reviews · {trek.region} Region Only
                </span>
                <h2>Reviews for {trek.shortTitle}</h2>
                <p className="td-section-sub">
                  Showing verified Google Reviews exclusively from trekkers who completed the {trek.shortTitle} in the {trek.region} region.
                </p>
              </div>

              <div className="td-review-summary">
                <div className="td-review-score">
                  <div className="td-google-badge-inline">
                    <GoogleGIcon size={20} />
                    <span>Google Rating</span>
                  </div>
                  <strong className="tabular-nums">{trek.reviewSummary.rating.toFixed(1)}</strong>
                  <div className="td-review-stars" aria-label={`Rated ${trek.reviewSummary.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} size={16} fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <small>Based on {trek.reviewSummary.totalCount} {trek.region} region reviews</small>
                </div>

                <div className="td-review-bars">
                  {trek.reviewSummary.breakdown.map((item) => (
                    <div key={item.label} className="td-review-bar-row">
                      <span>{item.label}</span>
                      <div className="td-bar-track" aria-hidden="true">
                        <div
                          className="td-bar-fill"
                          style={{ width: `${(item.score / 5) * 100}%` }}
                        />
                      </div>
                      <strong className="tabular-nums">{item.score.toFixed(1)}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="td-reviews-grid">
                {getGoogleReviewsByTrek(trek.id, trek.region).map((rev) => (
                  <article key={rev.id} className="td-review-card">
                    <div className="td-review-card-top">
                      <div className="td-review-person">
                        <span
                          className="td-review-avatar"
                          style={{ backgroundColor: rev.avatarColor }}
                          aria-hidden="true"
                        >
                          {rev.initials}
                        </span>
                        <div>
                          <strong className="td-review-author">{rev.author}</strong>
                          <span className="td-review-meta">
                            {rev.country}
                            {rev.localGuide ? ' · Local Guide' : ''} · {rev.seasonDate}
                          </span>
                        </div>
                      </div>
                      <GoogleGIcon size={16} />
                    </div>

                    <div className="td-review-head">
                      <h4>{rev.title}</h4>
                      <span className="td-review-pill">
                        <Star size={12} fill="currentColor" aria-hidden="true" /> {rev.rating}.0
                      </span>
                    </div>
                    <p>{rev.body}</p>
                    <small className="td-review-type">
                      {rev.destination} Region · {rev.tripType}
                    </small>
                  </article>
                ))}
              </div>
            </section>

            {/* ==================== 06. INCLUDES & PACKING ==================== */}
            <section id="includes" className="td-section td-card">
              <div className="td-section-head">
                <span className="eyebrow">06 · What’s Covered, Permits &amp; Kit</span>
                <h2>Trip Inclusions, Exclusions &amp; Packing List</h2>
                <p className="td-section-sub">
                  Transparent Kathmandu-to-Kathmandu breakdown with zero unexpected agency add-ons on the trail.
                </p>
              </div>

              <div className="td-includes-grid">
                <div className="td-include-col is-yes">
                  <h3><CheckCircle2 size={19} aria-hidden="true" /> What Is Included</h3>
                  <ul>
                    {trek.included.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="td-include-col is-no">
                  <h3><XCircle size={19} aria-hidden="true" /> What Is Excluded</h3>
                  <ul>
                    {trek.excluded.map((item) => (
                      <li key={item}>
                        <XCircle size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Permits Box */}
              <div className="td-permits-box">
                <div className="td-permits-head">
                  <FileCheck2 size={18} aria-hidden="true" />
                  <h3>Permits Handled for This Route</h3>
                </div>
                <div className="td-permits-grid">
                  {trek.permitsList.map((permit) => (
                    <div key={permit.name} className="td-permit-item">
                      <strong>{permit.name}</strong>
                      <p>{permit.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Packing Checklist */}
              <div className="td-packing-section">
                <div className="td-packing-head">
                  <div>
                    <h3>Interactive Equipment &amp; Packing Checklist</h3>
                    <p>
                      Porters carry your shared duffel allowance; carry only warm water, shell layers, and camera inside a light daypack.
                    </p>
                  </div>
                  <div className="td-packing-progress tabular-nums">
                    <strong>{checkedGear.size}</strong> / {totalGearItems} checked
                  </div>
                </div>

                <div className="td-packing-cols">
                  {[
                    ['Clothing & Layering', trek.packingDetailed.clothing],
                    ['Footwear & Trail Gear', trek.packingDetailed.gear],
                    ['Documents, Health & Power', trek.packingDetailed.essentials],
                  ].map(([groupTitle, items]) => (
                    <div key={groupTitle} className="td-packing-group">
                      <h4>{groupTitle}</h4>
                      <ul>
                        {items.map((item) => {
                          const isChecked = checkedGear.has(item);
                          return (
                            <li key={item}>
                              <button
                                type="button"
                                className={`td-pack-item ${isChecked ? 'is-checked' : ''}`}
                                onClick={() => toggleGearItem(item)}
                                aria-pressed={isChecked}
                              >
                                <span className="td-pack-box" aria-hidden="true">
                                  {isChecked && <Check size={12} />}
                                </span>
                                <span>{item}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Right Booking & Inquiry Sidebar */}
          <aside className="td-sidebar">
            <div className="td-book-card">
              <div className="td-book-banner">
                <span>{trek.region} Region</span>
                <span>{trek.duration}</span>
              </div>

              <div className="td-book-body">
                <small className="td-book-kicker">Transparent trip price</small>
                <div className="td-book-price-row">
                  <strong className="td-book-price tabular-nums">
                    {selectedDeparture ? selectedDeparture.price : trek.price}
                  </strong>
                  <span>per trekker</span>
                </div>
                <p className="td-book-sub">All trail permits, licensed guide &amp; lodges included.</p>

                {selectedDeparture ? (
                  <div className="td-selected-dep">
                    <div>
                      <small>Selected Departure</small>
                      <strong>
                        {formatDateShort(selectedDeparture.startDate)} – {formatDateShort(selectedDeparture.endDate)}
                      </strong>
                      <span>{selectedDeparture.status} · {selectedDeparture.spotsLeft} spots remaining</span>
                    </div>
                    <button
                      type="button"
                      className="td-clear-dep"
                      onClick={() => setSelectedDeparture(null)}
                      aria-label="Clear selected date"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="td-pick-date-link"
                    onClick={() => handleSelectSection('overview')}
                  >
                    <CalendarDays size={15} aria-hidden="true" />
                    <span>Pick a 2026–2027 group date in Overview</span>
                  </button>
                )}

                <div className="td-book-actions">
                  <Link to={contactHref} className="btn btn-primary td-book-btn">
                    <CalendarDays size={16} aria-hidden="true" />
                    {selectedDeparture ? 'Reserve Selected Date' : 'Check Availability'}
                  </Link>
                  <Link
                    to={`/contact?trek=${encodeURIComponent(trek.id)}&mode=custom`}
                    className="btn btn-outline td-book-btn"
                  >
                    Customize This Itinerary
                  </Link>
                </div>

                <ul className="td-book-guarantees">
                  <li><CheckCircle2 size={14} aria-hidden="true" /> Small groups capped for calmer pacing</li>
                  <li><CheckCircle2 size={14} aria-hidden="true" /> Free solo-traveler permit pairing</li>
                  <li><CheckCircle2 size={14} aria-hidden="true" /> Fair porter load weights &amp; insured crew</li>
                </ul>
              </div>
            </div>

            <div className="td-expert-card">
              <div className="td-expert-head">
                <Phone size={16} aria-hidden="true" />
                <strong>Talk to a Kathmandu Route Specialist</strong>
              </div>
              <p>
                Want to shift acclimatization days, add a scenic flight, or combine valleys? Ask our guides who lead this trail every season.
              </p>
              <a
                href={`https://wa.me/9779851142116?text=${encodeURIComponent(`Hi Shangrilla Eco Trek, I have a question about the ${trek.title}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="td-whatsapp-link"
              >
                <MessageCircle size={15} aria-hidden="true" /> Message on WhatsApp
              </a>
            </div>
          </aside>
        </div>

        {/* Related Journeys Strip */}
        <section className="td-related">
          <div className="site-container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Explore Nearby Trails</span>
                <h2 className="section-heading">More routes to compare</h2>
              </div>
              <Link to="/treks" className="text-link">
                View All {treks.length} Treks <ArrowUpRight size={15} />
              </Link>
            </div>
            <div className="trek-grid">
              {relatedTreks.map((item) => (
                <TrekCard key={item.id} {...item} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default TrekDetail;
