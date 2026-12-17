import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Clock, Menu, Phone, X, ArrowUpRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';
import RollText from './home/RollText';

const navItems = [
  { label: 'Home', path: '/', image: '/images/home/sunrise-viewpoint.jpg', sub: 'Kathmandu · Local guides since 2007' },
  { label: 'Treks', path: '/treks', image: '/images/home/prayer-flags-pass.jpg', sub: 'Classic routes, peaks & short walks' },
  { label: 'Destinations', path: '/destinations', image: '/images/home/mustang-cliffs.jpg', sub: 'Everest, Annapurna, Langtang, Manaslu & Mustang' },
  { label: 'About Us', path: '/about-us', image: '/images/home/basecamp-group.jpg', sub: 'Our mountain team, safety & ethics' },
  { label: 'Contact', path: '/contact', image: '/images/home/namche.jpg', sub: 'Plan a custom or small-group itinerary' },
];

const quickTreks = [
  { label: 'Everest Base Camp', path: '/treks/everest-base-camp' },
  { label: 'Annapurna Base Camp', path: '/treks/annapurna-base-camp' },
  { label: 'Manaslu Circuit', path: '/treks/manaslu-circuit' },
  { label: 'Upper Mustang', path: '/treks/upper-mustang' },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [location] = useLocation();
  const menuRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  // Sync hovered preview to current route when opening
  useEffect(() => {
    if (open) {
      setHasOpened(true);
      const idx = navItems.findIndex((item) => item.path === location);
      if (idx >= 0) setHoveredIdx(idx);
    }
  }, [open, location]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!open) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 80);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  // GSAP Full-Screen Menu Reveal choreography
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;

    const links = el.querySelectorAll('.fs-nav-inner');
    const aside = el.querySelector('.fs-menu-aside');
    const foot = el.querySelector('.fs-menu-foot');

    if (prefersReducedMotion()) {
      gsap.set(el, {
        visibility: open ? 'visible' : 'hidden',
        clipPath: open ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)',
      });
      return;
    }

    gsap.killTweensOf([el, links, aside, foot]);

    if (open) {
      const tl = gsap.timeline();
      tl.set(el, { visibility: 'visible' })
        .fromTo(
          el,
          { clipPath: 'inset(0% 0% 100% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.72, ease: 'expo.inOut' }
        )
        .fromTo(
          links,
          { yPercent: 112, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.06, ease: 'expo.out' },
          '-=0.35'
        )
        .fromTo(
          [aside, foot],
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out' },
          '-=0.45'
        );
    } else {
      gsap.to(el, {
        clipPath: 'inset(0% 0% 100% 0%)',
        duration: 0.52,
        ease: 'expo.inOut',
        onComplete: () => gsap.set(el, { visibility: 'hidden' }),
      });
    }
  }, [open]);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <span><Clock size={12} aria-hidden="true" /> Replies within 24 hours</span>
          <span>Local knowledge. Thoughtful pacing. Clear advice.</span>
          <span className="tabular-nums"><Phone size={12} aria-hidden="true" /> +977 9851142116</span>
        </div>
      </div>

      <div className="site-container nav-row">
        <Link to="/" className="brand-mark" aria-label="Shangrilla Eco Trek home">
          <img className="brand-logo" src="/shangrilla.png" alt="Shangrilla Eco Trek logo" />
          <span className="brand-word">Shangrilla Eco Trek<small>Himalayan journeys</small></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} className={location === item.path ? 'active' : ''}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link to="/contact" className="btn btn-primary nav-cta" data-magnetic="0.2">
            Plan a journey <ArrowUpRight size={15} />
          </Link>
          <button
            type="button"
            className="nav-menu-btn"
            onClick={() => setOpen(true)}
            aria-label="Open full-screen menu"
            aria-expanded={open}
            aria-controls="fullscreen-nav"
            data-magnetic="0.2"
          >
            <Menu size={17} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>

        <button
          type="button"
          className="mobile-toggle"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="fullscreen-nav"
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      <div
        id="fullscreen-nav"
        ref={menuRef}
        className={`fs-menu ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Full screen navigation"
        aria-hidden={!open}
      >
        <div className="site-container fs-menu-inner">
          <div className="fs-menu-top">
            <Link to="/" className="brand-mark fs-brand" onClick={() => setOpen(false)}>
              <img className="brand-logo" src="/shangrilla.png" alt="Shangrilla Eco Trek logo" />
              <span className="brand-word">Shangrilla Eco Trek<small>Himalayan journeys</small></span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              className="fs-close-btn"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              data-magnetic="0.2"
            >
              <span>Close</span>
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="fs-menu-grid">
            <nav className="fs-nav" aria-label="Full screen menu links">
              {navItems.map((item, idx) => (
                <div className="fs-nav-mask" key={item.path}>
                  <Link
                    to={item.path}
                    className={`fs-nav-inner roll-host ${location === item.path ? 'is-current' : ''}`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                  >
                    <span className="fs-nav-num tabular-nums">0{idx + 1}</span>
                    <span className="fs-nav-label">
                      <RollText text={item.label} />
                    </span>
                    <ArrowUpRight className="fs-nav-arrow" size={24} aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </nav>

            <aside className="fs-menu-aside">
              <div className="fs-preview">
                {hasOpened &&
                  navItems.map((item, idx) => (
                    <img
                      key={item.path}
                      src={item.image}
                      alt=""
                      className={hoveredIdx === idx ? 'is-active' : ''}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                <div className="fs-preview-cap">
                  <span className="eyebrow">0{hoveredIdx + 1} · {navItems[hoveredIdx].label}</span>
                  <p>{navItems[hoveredIdx].sub}</p>
                </div>
              </div>

              <div className="fs-quick">
                <span className="fs-quick-title">Popular itineraries</span>
                <div className="fs-quick-links">
                  {quickTreks.map((t) => (
                    <Link
                      key={t.path}
                      to={t.path}
                      onClick={() => setOpen(false)}
                      tabIndex={open ? 0 : -1}
                    >
                      {t.label} <ArrowUpRight size={13} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          <div className="fs-menu-foot">
            <span>Thamel, Kathmandu · Nepal, Bhutan &amp; Tibet</span>
            <span className="tabular-nums">+977 9851142116 · info@shangrillaecotrek.com</span>
            <Link
              to="/contact"
              className="btn btn-secondary"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              Plan a journey <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
