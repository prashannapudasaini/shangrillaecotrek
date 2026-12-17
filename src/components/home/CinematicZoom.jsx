import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';
import TrekPlannerWidget from './TrekPlannerWidget';

const seasonalHighlights = [
  ['Spring', 'Rhododendron Ridges'],
  ['Autumn', 'High Glacier Passes'],
  ['Winter', 'Quiet Snow Valleys'],
  ['Monsoon', 'Mustang Rain-Shadow'],
];

/**
 * Scroll-driven Portal Expansion over /hero_trek.mp4 featuring an isolated
 * interactive Himalayan Season & Pace Trek Planner widget.
 */
const CinematicZoom = () => {
  const ref = useRef(null);
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  // Defer loading /hero_trek.mp4 until near viewport, and pause offscreen
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      return undefined;
    }

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoadVideo(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    loadObserver.observe(node);

    return () => loadObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoadVideo) return undefined;
    const video = videoRef.current;
    const node = ref.current;
    if (!video || !node) return undefined;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    if (prefersReducedMotion()) {
      video.pause();
      return undefined;
    }

    const tryPlay = () => {
      video.muted = true;
      video.play().catch(() => {});
    };

    video.load();
    tryPlay();
    video.addEventListener('canplay', tryPlay);

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        if (!video) return;
        if (entry.isIntersecting) {
          tryPlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.02 }
    );

    playObserver.observe(node);
    return () => {
      video.removeEventListener('canplay', tryPlay);
      playObserver.disconnect();
    };
  }, [shouldLoadVideo]);

  useMotion(ref, (scope) => {
    const mm = gsap.matchMedia();
    const frame = scope.querySelector('.cz-frame');
    const media = scope.querySelector('.cz-media');
    const $ = (s) => scope.querySelectorAll(s);

    mm.add('(min-width: 900px)', () => {
      const start = 'inset(19% 25% 19% 25% round 20px)';

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
        },
      });

      tl.fromTo(frame, { clipPath: start }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.72 }, 0)
        .fromTo(media, { scale: 1.28 }, { scale: 1, duration: 0.85 }, 0)
        .fromTo($('.cz-top-cue'), { yPercent: 0, opacity: 1 }, { yPercent: -60, opacity: 0, duration: 0.45 }, 0)
        .fromTo($('.cz-bottom-cue'), { yPercent: 0, opacity: 1 }, { yPercent: 60, opacity: 0, duration: 0.45 }, 0)
        .fromTo($('.cz-shade'), { opacity: 0.2 }, { opacity: 1, duration: 0.35 }, 0.42)
        .fromTo($('.cz-line > span'), { yPercent: 110 }, { yPercent: 0, duration: 0.32, stagger: 0.07, ease: 'power3.out' }, 0.52)
        .fromTo($('.cz-reveal-item'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out' }, 0.6)
        .to({}, { duration: 0.15 });
    });

    mm.add('(max-width: 899px)', () => {
      gsap.set(frame, { clipPath: 'inset(0% 0% 0% 0% round 0px)' });
      gsap.fromTo(
        $('.cz-reveal-item'),
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: scope, start: 'top 80%', once: true },
        }
      );
    });

    return () => mm.revert();
  });

  return (
    <section className="cz" ref={ref} aria-labelledby="cz-title">
      <div className="cz-stage">
        <div className="cz-top-cue site-container" aria-hidden="true">
          <span className="eyebrow">Live Himalayan Trail Planner</span>
          <div className="cz-altitude-ruler">
            {seasonalHighlights.map(([season, note], idx) => (
              <span className="cz-ruler-stop" key={season}>
                {idx > 0 && <span className="cz-ruler-sep">·</span>}
                <strong>{season}</strong>
                <span>{note}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="cz-frame">
          <video
            ref={videoRef}
            className="cz-media"
            poster="/images/home/prayer-flags-pass.jpg"
            autoPlay={shouldLoadVideo && !prefersReducedMotion()}
            muted
            loop
            playsInline
            preload={shouldLoadVideo ? 'metadata' : 'none'}
            aria-hidden="true"
          >
            {shouldLoadVideo && <source src="/hero_trek.mp4" type="video/mp4" />}
          </video>
          <div className="cz-shade" />
        </div>

        <div className="cz-bottom-cue" aria-hidden="true">
          <span>Scroll to open trail planner</span>
          <ChevronDown size={15} />
        </div>

        <div className="cz-copy site-container">
          <div className="cz-overlay-grid">
            <div className="cz-overlay-left">
              <span className="eyebrow cz-reveal-item">Nepal Season &amp; Route Matcher</span>
              <h2 id="cz-title" className="cz-title">
                <span className="cz-line"><span>Every season opens</span></span>
                <span className="cz-line"><span><em>a different Himalaya.</em></span></span>
              </h2>
              <p className="cz-sub cz-reveal-item">
                From spring rhododendron ridges above Pokhara to crisp autumn high
                passes, quiet winter trails, and Upper Mustang’s monsoon rain-shadow,
                match your travel window and available days to the right corridor.
              </p>
            </div>

            <div className="cz-reveal-item">
              <TrekPlannerWidget />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CinematicZoom;
