import { useLayoutEffect, useEffect } from 'react';
import { gsap, ScrollTrigger, SplitText, prefersReducedMotion } from './gsapConfig';

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const once = (trigger, start = 'top 86%') => ({ trigger, start, once: true });

/**
 * Declarative, data-attribute driven reveal system.
 * Everything animates transform / opacity / clip-path only and
 * fires once, so nothing keeps working after it has been seen.
 *
 *  data-split="chars"   SplitText character reveal inside masked lines
 *  data-split="lines"   Vertical typography (line mask) reveal
 *  data-split="words"   Word-by-word stagger
 *  data-split="scrub"   Word-by-word opacity tied to scroll position
 *  data-blur            Blur-to-focus (use on small text blocks only)
 *  data-scramble        Text scramble on enter
 *  data-reveal="clip"   Image clip-path reveal (bottom -> top) + scale-down
 *  data-reveal="wipe"   Horizontal image wipe (left -> right)
 *  data-stagger         Staggered entrance of direct children
 *  data-parallax="12"   yPercent parallax (scrubbed)
 *  data-gradient        Gradient sweep across text, scrubbed
 */
export function initReveals(scope) {
  const q = gsap.utils.selector(scope);

  q('[data-split="chars"]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines,words,chars',
      mask: 'lines',
      linesClass: 'st-line',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          yPercent: 118,
          rotate: 4,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.016,
          scrollTrigger: once(el, 'top 88%'),
        }),
    });
  });

  q('[data-split="lines"]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'st-line',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.05,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: once(el, 'top 88%'),
        }),
    });
  });

  q('[data-split="words"]').forEach((el) => {
    SplitText.create(el, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.words, {
          y: 18,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.028,
          scrollTrigger: once(el, 'top 90%'),
        }),
    });
  });

  q('[data-split="scrub"]').forEach((el) => {
    SplitText.create(el, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              end: 'bottom 52%',
              scrub: 0.4,
            },
          }
        ),
    });
  });

  q('[data-blur]').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power3.out',
        delay: parseFloat(el.dataset.blur) || 0,
        scrollTrigger: once(el, 'top 90%'),
      }
    );
  });

  q('[data-scramble]').forEach((el) => {
    const text = el.textContent;
    gsap.to(el, {
      duration: 1.3,
      ease: 'none',
      scrambleText: { text, chars: 'ABCDEFGHJKLMNPRSTUVWXYZ0123456789', revealDelay: 0.25, speed: 0.6 },
      scrollTrigger: once(el, 'top 92%'),
    });
  });

  q('[data-reveal="clip"]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: once(el, 'top 85%') });
    tl.fromTo(
      el,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.25, ease: 'expo.inOut' }
    );
    if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0.1);
  });

  q('[data-reveal="wipe"]').forEach((el) => {
    const img = el.querySelector('img');
    const tl = gsap.timeline({ scrollTrigger: once(el, 'top 85%') });
    tl.fromTo(
      el,
      { clipPath: 'inset(0% 100% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut' }
    );
    if (img) tl.fromTo(img, { scale: 1.2, xPercent: -6 }, { scale: 1, xPercent: 0, duration: 1.5, ease: 'expo.out' }, 0.05);
  });

  q('[data-stagger]').forEach((parent) => {
    const kids = Array.from(parent.children);
    if (!kids.length) return;
    gsap.set(kids, { opacity: 0, y: 48 });
    ScrollTrigger.batch(kids, {
      start: 'top 92%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: 'expo.out',
          stagger: 0.09,
          overwrite: true,
        }),
    });
  });

  q('[data-parallax]').forEach((el) => {
    const amount = parseFloat(el.dataset.parallax) || 10;
    gsap.fromTo(
      el,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });

  q('[data-gradient]').forEach((el) => {
    gsap.fromTo(
      el,
      { backgroundPositionX: '100%' },
      {
        backgroundPositionX: '0%',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 45%', scrub: 0.5 },
      }
    );
  });
}

/**
 * Runs the reveal system plus an optional custom setup inside a gsap context
 * scoped to `ref`. Everything is reverted automatically on unmount.
 */
export function useMotion(ref, setup, deps = []) {
  useIsoLayoutEffect(() => {
    if (!ref.current || prefersReducedMotion()) return undefined;
    let cleanup;
    const ctx = gsap.context(() => {
      initReveals(ref.current);
      cleanup = setup?.(ref.current);
    }, ref);
    return () => {
      if (typeof cleanup === 'function') cleanup();
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
