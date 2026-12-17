import { useCallback, useEffect, useRef, useState } from 'react';
import { Activity, ArrowUpRight, ChevronLeft, ChevronRight, Clock3, Mountain } from 'lucide-react';
import { Link } from 'wouter';
import { treks } from '../../data/treks';

const featuredConfig = [
  ['everest-base-camp', '/images/treks/everest-base-camp.jpg', 'Best Seller'],
  ['annapurna-base-camp', '/images/treks/annapurna-base-camp.jpg', 'Classic Sanctuary'],
  ['mardi-himal', '/images/treks/mardi-himal.jpg', 'Short Ridge'],
  ['manaslu-circuit', '/images/treks/manaslu-circuit.jpg', 'Restricted Circuit'],
  ['langtang-valley', '/images/treks/langtang-valley.jpg', 'Near Kathmandu'],
  ['upper-mustang', '/images/treks/upper-mustang.jpg', 'High Desert'],
];

const featured = featuredConfig
  .map(([id, image, badge]) => {
    const trek = treks.find((t) => t.id === id);
    return trek ? { ...trek, cardImage: image, badge } : null;
  })
  .filter(Boolean);

/**
 * Featured treks section rising smoothly over OverlapManifesto.
 * Zero scroll-hijacking: uses a lightweight native horizontal slider
 * with Previous / Next controls, pagination dots, and touch swipe.
 */
const SignatureTreks = () => {
  const sliderRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateScrollState = useCallback(() => {
    const el = sliderRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);

    const firstCard = el.querySelector('.sig-card');
    if (firstCard) {
      const gap = parseFloat(window.getComputedStyle(el).columnGap || '16') || 16;
      const step = firstCard.offsetWidth + gap;
      const idx = Math.min(featured.length - 1, Math.max(0, Math.round(el.scrollLeft / step)));
      setActiveIndex(idx);
    }
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const slideBy = (direction) => {
    const el = sliderRef.current;
    if (!el) return;
    const firstCard = el.querySelector('.sig-card');
    const gap = parseFloat(window.getComputedStyle(el).columnGap || '16') || 16;
    const step = firstCard ? firstCard.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const slideTo = (idx) => {
    const el = sliderRef.current;
    if (!el) return;
    const cards = el.querySelectorAll('.sig-card');
    const target = cards[idx];
    if (target) {
      el.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    }
  };

  return (
    <section id="treks" className="sig" aria-labelledby="sig-title">
      <div className="site-container">
        <header className="sig-head">
          <div className="sig-head-copy">
            <span className="eyebrow">Featured Treks · 2026 Season</span>
            <h2 id="sig-title" className="sig-title">
              Choose the trail <em>that fits you.</em>
            </h2>
            <p className="sig-lead">
              Six routes our guides return to every season, from a one-week ridge walk
              above Pokhara to the high desert of Upper Mustang. Each itinerary includes
              acclimatization days, licensed guides, and permits.
            </p>
          </div>

          <div className="sig-head-controls">
            <div className="sig-nav-btns" role="group" aria-label="Slide featured treks">
              <button
                type="button"
                className="sig-nav-btn"
                onClick={() => slideBy(-1)}
                disabled={!canPrev}
                aria-label="Previous trek"
              >
                <ChevronLeft size={19} aria-hidden="true" />
              </button>
              <span className="sig-counter tabular-nums" aria-live="polite">
                {String(activeIndex + 1).padStart(2, '0')} / {String(featured.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="sig-nav-btn"
                onClick={() => slideBy(1)}
                disabled={!canNext}
                aria-label="Next trek"
              >
                <ChevronRight size={19} aria-hidden="true" />
              </button>
            </div>

            <Link to="/treks" className="text-link sig-all-link">
              <span>Explore all 20+ treks</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </header>

        <div className="sig-slider-wrap">
          <button
            type="button"
            className="sig-side-btn sig-side-prev"
            onClick={() => slideBy(-1)}
            disabled={!canPrev}
            aria-label="Slide to previous treks"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          <div
            ref={sliderRef}
            className="sig-slider"
            onScroll={updateScrollState}
            tabIndex={0}
            aria-label="Featured Himalayan treks slider"
          >
            {featured.map((trek, idx) => (
              <article className="sig-card" key={trek.id}>
                <Link
                  to={`/treks/${trek.id}`}
                  className="sig-photo-card"
                  aria-label={`View ${trek.shortTitle}`}
                >
                  <img
                    src={trek.cardImage}
                    alt={`${trek.shortTitle} trail in the ${trek.region} region`}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="sig-card-badge">{trek.badge}</span>
                  <span className="sig-card-price tabular-nums">From {trek.price}</span>
                </Link>

                <div className="sig-card-body">
                  <span className="sig-stage-kicker tabular-nums">
                    Trail {String(idx + 1).padStart(2, '0')} · {trek.region} Region
                  </span>
                  <h3>
                    <Link to={`/treks/${trek.id}`}>{trek.shortTitle}</Link>
                  </h3>
                  <p>{trek.description}</p>

                  <ul className="sig-stage-meta">
                    <li className="tabular-nums">
                      <Clock3 size={13} aria-hidden="true" />
                      {trek.duration}
                    </li>
                    <li className="tabular-nums">
                      <Mountain size={13} aria-hidden="true" />
                      {trek.altitude}
                    </li>
                    <li>
                      <Activity size={13} aria-hidden="true" />
                      {trek.difficulty}
                    </li>
                  </ul>

                  <Link to={`/treks/${trek.id}`} className="sig-stage-link">
                    <span>View itinerary</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="sig-side-btn sig-side-next"
            onClick={() => slideBy(1)}
            disabled={!canNext}
            aria-label="Slide to next treks"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="sig-dots" role="tablist" aria-label="Jump to featured trek">
          {featured.map((trek, idx) => (
            <button
              key={trek.id}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`Show ${trek.shortTitle}`}
              className={`sig-dot ${activeIndex === idx ? 'is-active' : ''}`}
              onClick={() => slideTo(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureTreks;
