import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Compass, Mountain, Play, Wind, X } from 'lucide-react';
import { Link } from 'wouter';
import {
  canHover,
  gsap,
  MotionPathPlugin,
  prefersReducedMotion,
} from '../lib/gsapConfig';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// Flowing golden expedition curve climbing from the rocky ridge toward the peak
const TRAIL_PATH =
  'M 95 572 C 155 525, 205 495, 248 456 C 308 402, 338 386, 396 336 C 458 282, 495 246, 552 198 C 594 162, 632 138, 668 118';

const trailNodes = [
  { id: 'trailhead', cx: 112, cy: 558, r: 4.5, delay: '0s' },
  { id: 'breathe', cx: 248, cy: 456, r: 5.5, delay: '0.7s' },
  { id: 'further', cx: 396, cy: 336, r: 5.5, delay: '1.4s' },
  { id: 'higher', cx: 552, cy: 198, r: 6, delay: '2.1s' },
  { id: 'summit', cx: 668, cy: 118, r: 5, delay: '2.8s' },
];

const explorationPoints = [
  {
    id: 'higher',
    nodeId: 'higher',
    label: 'Explore Higher',
    subtitle: 'Mountain exploration',
    detail: 'High passes, glaciers, and unhurried ascent above 4,000 meters.',
    Icon: Mountain,
    posClass: 'ch-beacon-higher',
  },
  {
    id: 'further',
    nodeId: 'further',
    label: 'Go Further',
    subtitle: 'Adventure & discovery',
    detail: 'Remote valleys and ridge trails led by local mountain specialists.',
    Icon: Compass,
    posClass: 'ch-beacon-further',
  },
  {
    id: 'breathe',
    nodeId: 'breathe',
    label: 'Breathe Deeper',
    subtitle: 'Nature & wilderness',
    detail: 'Pine forests, monastery mornings, and quiet alpine air.',
    Icon: Wind,
    posClass: 'ch-beacon-breathe',
  },
];

const Hero = () => {
  const [activePoint, setActivePoint] = useState(null);
  const [videoOpen, setVideoOpen] = useState(false);

  const heroRef = useRef(null);
  const skyRef = useRef(null);
  const distantRef = useRef(null);
  const sceneRef = useRef(null);
  const foregroundRef = useRef(null);
  const trailPathRef = useRef(null);
  const trailGlowRef = useRef(null);
  const trailStreakRef = useRef(null);
  const trailOrbRef = useRef(null);
  const scrollCueRef = useRef(null);

  const modalRef = useRef(null);
  const modalFrameRef = useRef(null);
  const modalVideoRef = useRef(null);
  const modalCloseRef = useRef(null);
  const isClosingRef = useRef(false);

  // Hero entrance, golden SVG trail drawing, light travel & multi-layer parallax
  useIsoLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const path = trailPathRef.current;
    const glow = trailGlowRef.current;
    const streak = trailStreakRef.current;
    const orb = trailOrbRef.current;

    if (prefersReducedMotion()) {
      if (path && glow) {
        const len = path.getTotalLength();
        gsap.set([path, glow], { strokeDasharray: len, strokeDashoffset: 0 });
      }
      if (streak) gsap.set(streak, { opacity: 0 });
      if (orb) gsap.set(orb, { opacity: 0 });
      return undefined;
    }

    let streakTween;
    let orbTween;

    const ctx = gsap.context(() => {
      // 1. Staggered editorial entrance
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .fromTo('.ch-eyebrow', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 })
        .fromTo(
          '.ch-line-inner',
          { yPercent: 108, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.72, stagger: 0.11 },
          '-=0.3'
        )
        .fromTo('.ch-lead', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, '-=0.42')
        .fromTo(
          '.ch-actions > *',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, stagger: 0.09 },
          '-=0.36'
        )
        .fromTo(
          '.ch-beacon, .ch-video-trigger',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
          '-=0.35'
        );

      // 2. Self-drawing golden expedition trail + light travel effect
      if (path && glow) {
        const total = path.getTotalLength();
        gsap.set([path, glow], { strokeDasharray: total, strokeDashoffset: total });
        gsap.to([path, glow], {
          strokeDashoffset: 0,
          duration: 2.1,
          delay: 0.2,
          ease: 'power2.inOut',
        });

        if (streak) {
          gsap.set(streak, { strokeDasharray: `84 ${total}`, strokeDashoffset: 84, opacity: 0 });
          gsap.to(streak, { opacity: 0.9, duration: 0.5, delay: 1.9 });
          streakTween = gsap.to(streak, {
            strokeDashoffset: -total,
            duration: 5.5,
            delay: 1.9,
            repeat: -1,
            ease: 'none',
          });
        }

        if (orb && MotionPathPlugin) {
          gsap.set(orb, { opacity: 0 });
          gsap.to(orb, { opacity: 1, duration: 0.5, delay: 1.8 });
          orbTween = gsap.to(orb, {
            motionPath: {
              path,
              align: path,
              alignOrigin: [0.5, 0.5],
            },
            duration: 7.5,
            delay: 1.8,
            repeat: -1,
            ease: 'power1.inOut',
          });
        }
      }

      // 3. Gentle scroll-based mountain depth parallax & scroll indicator fade
      const scrollTargets = [
        [skyRef.current, 4],
        [distantRef.current, 7],
        [sceneRef.current, 10],
        [foregroundRef.current, -5],
      ];
      scrollTargets.forEach(([el, yPct]) => {
        if (!el) return;
        gsap.to(el, {
          yPercent: yPct,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      if (scrollCueRef.current) {
        gsap.to(scrollCueRef.current, {
          opacity: 0,
          y: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: '25% top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    // Pause infinite hero animations when scrolled offscreen for 60fps scrolling
    const offscreenObs =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              const visible = entry.isIntersecting;
              hero.classList.toggle('is-offscreen', !visible);
              if (visible) {
                streakTween?.resume();
                orbTween?.resume();
              } else {
                streakTween?.pause();
                orbTween?.pause();
              }
            },
            { threshold: 0.01 }
          )
        : null;
    offscreenObs?.observe(hero);

    // 4. Multi-layer mouse-movement parallax (desktop fine pointers only)
    if (!canHover()) {
      return () => {
        offscreenObs?.disconnect();
        ctx.revert();
      };
    }

    const qSkyX = gsap.quickTo(skyRef.current, 'x', { duration: 0.85, ease: 'power3.out' });
    const qSkyY = gsap.quickTo(skyRef.current, 'y', { duration: 0.85, ease: 'power3.out' });
    const qDistX = gsap.quickTo(distantRef.current, 'x', { duration: 0.75, ease: 'power3.out' });
    const qDistY = gsap.quickTo(distantRef.current, 'y', { duration: 0.75, ease: 'power3.out' });
    const qSceneX = gsap.quickTo(sceneRef.current, 'x', { duration: 0.65, ease: 'power3.out' });
    const qSceneY = gsap.quickTo(sceneRef.current, 'y', { duration: 0.65, ease: 'power3.out' });
    const qFgX = gsap.quickTo(foregroundRef.current, 'x', { duration: 0.55, ease: 'power3.out' });
    const qFgY = gsap.quickTo(foregroundRef.current, 'y', { duration: 0.55, ease: 'power3.out' });

    const onPointerMove = (e) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      qSkyX(nx * -6);
      qSkyY(ny * -4);
      qDistX(nx * -12);
      qDistY(ny * -8);
      qSceneX(nx * -18);
      qSceneY(ny * -12);
      qFgX(nx * 14);
      qFgY(ny * 10);
    };

    const onPointerLeave = () => {
      qSkyX(0);
      qSkyY(0);
      qDistX(0);
      qDistY(0);
      qSceneX(0);
      qSceneY(0);
      qFgX(0);
      qFgY(0);
    };

    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    hero.addEventListener('pointerleave', onPointerLeave);

    return () => {
      offscreenObs?.disconnect();
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      ctx.revert();
    };
  }, []);

  // Full-screen video modal entrance animation, scroll lock & Escape handler
  const closeModal = useCallback(() => {
    if (isClosingRef.current) return;
    const video = modalVideoRef.current;
    if (video) {
      video.pause();
    }

    if (prefersReducedMotion() || !modalRef.current || !modalFrameRef.current) {
      setVideoOpen(false);
      return;
    }

    isClosingRef.current = true;
    gsap.to(modalFrameRef.current, {
      scale: 0.95,
      y: 14,
      opacity: 0,
      duration: 0.24,
      ease: 'power2.in',
    });
    gsap.to(modalRef.current, {
      opacity: 0,
      duration: 0.26,
      ease: 'power2.in',
      onComplete: () => {
        isClosingRef.current = false;
        setVideoOpen(false);
      },
    });
  }, []);

  useEffect(() => {
    if (!videoOpen) return undefined;
    isClosingRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (!prefersReducedMotion() && modalRef.current && modalFrameRef.current) {
      gsap.fromTo(modalRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power2.out' });
      gsap.fromTo(
        modalFrameRef.current,
        { scale: 0.94, y: 18, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.42, ease: 'expo.out' }
      );
    }

    const focusTimer = window.setTimeout(() => modalCloseRef.current?.focus(), 60);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [videoOpen, closeModal]);

  const scrollToNextSection = () => {
    const next = document.getElementById('about') || heroRef.current?.nextElementSibling;
    if (next) {
      next.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  const activeNodeId = explorationPoints.find((p) => p.id === activePoint)?.nodeId;

  return (
    <section className="ch-hero" id="home" ref={heroRef}>
      {/* Layer 1: Background Alpine Navy zenith & subtle golden horizon glow */}
      <div ref={skyRef} className="ch-layer ch-layer-sky" aria-hidden="true" />

      {/* Layer 3: Lone trekker on rocky ridge facing dramatic Himalayan massif */}
      <div ref={sceneRef} className="ch-layer ch-layer-scene" aria-hidden="true">
        <img
          src="/images/hero.jpg"
          alt="Lone trekker standing on a rocky Himalayan ridge facing snow-covered peaks"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>

      {/* Layer 2: Translucent distant valley mist & ridge silhouette for subtle depth */}
      <svg
        ref={distantRef}
        className="ch-layer ch-layer-distant"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="chMistGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#183658" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#275B89" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#183658" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 190 L210 148 L430 178 L660 112 L880 154 L1120 96 L1320 142 L1440 120 L1440 520 L0 520 Z"
          fill="url(#chMistGrad)"
        />
      </svg>

      {/* Atmospheric Alpine Navy scrim protecting left editorial copy */}
      <div className="ch-scrim" aria-hidden="true" />

      {/* Main Responsive Layout */}
      <div className="site-container ch-content">
        <div className="ch-grid">
          {/* Left Side — Editorial Typography & CTAs */}
          <div className="ch-copy">
            <p className="ch-eyebrow">TREK · EXPLORE · DISCOVER</p>

            <h1 className="ch-headline">
              <span className="ch-line-mask">
                <span className="ch-line-inner">Turn Himalayan Dreams</span>
              </span>
              <span className="ch-line-mask">
                <span className="ch-line-inner">
                  into <em>Real Journeys.</em>
                </span>
              </span>
            </h1>

            <p className="ch-lead">
              Walk high mountain corridors across Nepal, Bhutan, and Tibet with
              experienced local leaders. Thoughtful acclimatization, cultural immersion,
              and responsible travel crafted for unhurried discovery.
            </p>

            <div className="ch-actions">
              <Link to="/treks" className="btn btn-secondary ch-cta-primary">
                <span>Explore All Treks</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="btn ch-cta-secondary"
                onClick={() => setVideoOpen(true)}
              >
                <Play size={14} aria-hidden="true" />
                <span>Watch Our Journey</span>
              </button>
            </div>
          </div>

          {/* Right Side — Layer 4: Integrated Golden Expedition Trail & Floating Beacons */}
          <div
            ref={foregroundRef}
            className="ch-stage"
            aria-label="Interactive Himalayan expedition trail"
          >
            {/* Mobile/tablet integrated mountain backdrop when stacked */}
            <img
              className="ch-stage-mobile-img"
              src="/images/hero.jpg"
              alt="Lone trekker standing on a rocky Himalayan ridge facing snow-covered peaks"
              loading="eager"
              decoding="async"
            />

            <svg
              className="ch-trail-svg"
              viewBox="0 0 760 680"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <filter id="chTrailGlowFilter" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <radialGradient id="chOrbGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FDF5D6" stopOpacity="1" />
                  <stop offset="45%" stopColor="#E3B63A" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#E3B63A" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft ambient under-glow */}
              <path
                ref={trailGlowRef}
                d={TRAIL_PATH}
                stroke="rgba(227, 182, 58, 0.36)"
                strokeWidth="7"
                strokeLinecap="round"
                filter="url(#chTrailGlowFilter)"
              />

              {/* Crisp self-drawing golden expedition trail */}
              <path
                ref={trailPathRef}
                d={TRAIL_PATH}
                stroke="#F8E29D"
                strokeWidth="2.1"
                strokeLinecap="round"
              />

              {/* Continuous light-travel highlight streak */}
              <path
                ref={trailStreakRef}
                d={TRAIL_PATH}
                stroke="#FEF7DF"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Illuminated pulsing waypoints along the trail */}
              {trailNodes.map((node) => {
                const isLit = activeNodeId === node.id;
                return (
                  <g
                    key={node.id}
                    className={`ch-trail-node ${isLit ? 'is-lit' : ''}`}
                    style={{ '--pulse-delay': node.delay }}
                  >
                    <circle
                      className="ch-node-halo"
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r * 3.1}
                      fill="rgba(227, 182, 58, 0.24)"
                    />
                    <circle
                      className="ch-node-ring"
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r * 1.9}
                      stroke="rgba(248, 226, 157, 0.68)"
                      strokeWidth="1.1"
                    />
                    <circle
                      className="ch-node-core"
                      cx={node.cx}
                      cy={node.cy}
                      r={node.r}
                      fill="#E3B63A"
                      stroke="#FDF5D6"
                      strokeWidth="1.4"
                    />
                  </g>
                );
              })}

              {/* Traveling light orb */}
              <g ref={trailOrbRef}>
                <circle r="15" fill="url(#chOrbGlow)" />
                <circle r="3.6" fill="#FFFFFF" />
              </g>
            </svg>

            {/* Three lightweight floating exploration labels integrated into the scenery */}
            {explorationPoints.map(({ id, label, subtitle, detail, Icon, posClass }) => {
              const isSelected = activePoint === id;
              return (
                <button
                  key={id}
                  type="button"
                  className={`ch-beacon ${posClass} ${isSelected ? 'is-active' : ''}`}
                  onMouseEnter={() => setActivePoint(id)}
                  onMouseLeave={() => setActivePoint(null)}
                  onFocus={() => setActivePoint(id)}
                  onBlur={() => setActivePoint(null)}
                  onClick={() => setActivePoint((cur) => (cur === id ? null : id))}
                  aria-expanded={isSelected}
                >
                  <span className="ch-beacon-icon" aria-hidden="true">
                    <Icon size={15} />
                  </span>
                  <span className="ch-beacon-text">
                    <strong>{label}</strong>
                    <small>{subtitle}</small>
                    <span className="ch-beacon-detail">{detail}</span>
                  </span>
                </button>
              );
            })}

            {/* Interactive cinematic video trigger integrated into lower-right landscape */}
            <button
              type="button"
              className="ch-video-trigger"
              onClick={() => setVideoOpen(true)}
              aria-label="Experience the Himalayas — watch expedition film"
            >
              <span className="ch-play-orbit" aria-hidden="true">
                <span className="ch-play-ring" />
                <span className="ch-play-core">
                  <Play size={16} fill="currentColor" />
                </span>
              </span>
              <span className="ch-video-label">
                <small>Expedition Film</small>
                <strong>Experience the Himalayas</strong>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Minimal animated scroll indicator */}
      <button
        ref={scrollCueRef}
        type="button"
        className="ch-scroll-cue"
        onClick={scrollToNextSection}
        aria-label="Scroll to next section"
      >
        <span className="ch-scroll-text">Scroll</span>
        <span className="ch-scroll-track" aria-hidden="true">
          <span className="ch-scroll-drop" />
        </span>
      </button>

      {/* Full-Screen Cinematic Video Modal */}
      {videoOpen && (
        <div
          ref={modalRef}
          className="ch-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Experience the Himalayas expedition film"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div ref={modalFrameRef} className="ch-modal-frame">
            <div className="ch-modal-head">
              <span className="ch-modal-title">
                <span className="ch-modal-dot" aria-hidden="true" />
                Shangrilla Eco Trek · Experience the Himalayas
              </span>
              <button
                ref={modalCloseRef}
                type="button"
                className="ch-modal-close"
                onClick={closeModal}
                aria-label="Close expedition film"
              >
                <span>Close</span>
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="ch-modal-video-wrap">
              <video
                ref={modalVideoRef}
                src="/hero_trek.mp4"
                poster="/images/hero.jpg"
                preload="none"
                controls
                autoPlay={!prefersReducedMotion()}
                playsInline
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
