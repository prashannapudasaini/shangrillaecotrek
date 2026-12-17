import { useRef } from 'react';
import { gsap } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';

const tiles = [
  {
    id: 't1',
    kind: 'photo',
    kicker: '01 / Trail Care',
    title: 'Warm Teahouse Meals & Lodges',
    text: 'Freshly cooked local dal bhat, hot ginger tea, and vetted mountain lodges reserved ahead along every corridor.',
    image: '/images/home/dalbhat.jpg',
    alt: 'Stainless steel plate of traditional Nepali dal bhat and milk tea on a teahouse table',
  },
  {
    id: 't2',
    kind: 'photo',
    kicker: '02 / Local Experts',
    title: 'Guides Born in the Valleys We Walk',
    text: 'Licensed Nepalese leaders trained in wilderness first aid, mountain weather reading, and calm daily pacing.',
    image: '/images/trekkers.jpg',
    alt: 'Licensed Nepalese trekking guide leading hikers along a Himalayan ridge trail',
  },
  {
    id: 't3',
    kind: 'photo',
    kicker: '03 / Responsible',
    title: 'Fair Porter & Yak Ratios',
    text: 'Strict load limits, full cold-weather gear, insurance, and fair wages for every porter and pack team.',
    image: '/images/home/yaks.jpg',
    alt: 'Yak caravan carrying trekking duffels along a rocky Khumbu trail beneath snow peaks',
  },
  {
    id: 't4',
    kind: 'photo',
    kicker: '04 / Heritage',
    title: 'Living Mountain Culture',
    text: 'Monastery mornings, Sherpa and Tamang hospitality, and respectful local connections on every route.',
    image: '/images/home/monastery.jpg',
    alt: 'Himalayan Buddhist monastery courtyard with prayer flags and snow peak behind',
  },
  {
    id: 't5',
    kind: 'photo',
    kicker: '05 / Personal',
    title: 'Small Groups & Private Pace',
    text: 'Unhurried days tailored to your walking rhythm, with 24/7 Kathmandu operations support.',
    image: '/images/home/basecamp-group.jpg',
    alt: 'Trekkers celebrating with their Nepali guide beside a prayer-flag cairn at base camp',
  },
  {
    id: 't6',
    kind: 'photo',
    kicker: '06 / Clear Pricing',
    title: 'Zero Hidden Surprises',
    text: 'Permits, lodges, domestic transfers, and local staff wages itemized cleanly before you confirm.',
    image: '/images/home/namche.jpg',
    alt: 'Himalayan village teahouse lodges nestled beneath snow peaks in Namche Bazaar',
  },
];

const scatteredDesktop = {
  '.bm-t1': { xPercent: -44, yPercent: -36, rotation: -9, scale: 0.84 },
  '.bm-t2': { xPercent: 6, yPercent: -52, rotation: 6, scale: 0.86 },
  '.bm-t3': { xPercent: 48, yPercent: -30, rotation: 11, scale: 0.84 },
  '.bm-t4': { xPercent: -48, yPercent: 38, rotation: 8, scale: 0.84 },
  '.bm-t5': { xPercent: -4, yPercent: 52, rotation: -6, scale: 0.86 },
  '.bm-t6': { xPercent: 46, yPercent: 36, rotation: -10, scale: 0.84 },
};

const BrokenMosaic = () => {
  const ref = useRef(null);
  const statusRef = useRef(null);
  const statusTextRef = useRef(null);
  const gridRef = useRef(null);

  useMotion(ref, (scope) => {
    const grid = gridRef.current;
    const blueprint = scope.querySelector('.bm-blueprint');
    const captions = scope.querySelectorAll('.bm-caption');
    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      let isLocked = false;
      Object.entries(scatteredDesktop).forEach(([sel, vars]) => {
        gsap.set(scope.querySelector(sel), vars);
      });
      gsap.set(captions, { y: 14, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.4,
          onUpdate: (self) => {
            const next = self.progress >= 0.72;
            if (next === isLocked) return;
            isLocked = next;
            statusRef.current?.classList.toggle('is-locked', next);
            grid?.classList.toggle('is-locked', next);
            if (statusTextRef.current) {
              statusTextRef.current.textContent = next ? 'Locked into one seamless plan' : 'Scattered logistics';
            }
          },
        },
      });

      Object.keys(scatteredDesktop).forEach((sel) => {
        tl.to(
          scope.querySelector(sel),
          { xPercent: 0, yPercent: 0, rotation: 0, scale: 1, duration: 0.78, ease: 'power2.out' },
          0
        );
      });

      tl.to(blueprint, { opacity: 0, duration: 0.65, ease: 'none' }, 0.1)
        .to(captions, { y: 0, opacity: 1, duration: 0.22, stagger: 0.03, ease: 'power2.out' }, 0.72)
        .fromTo(
          grid,
          { boxShadow: '0 0 0 1px rgba(201,59,56,0)' },
          { boxShadow: '0 24px 70px rgba(24,54,88,0.16), 0 0 0 1px rgba(201,59,56,0.45)', duration: 0.2 },
          0.76
        )
        .to({}, { duration: 0.18 });
    });

    mm.add('(max-width: 899px)', () => {
      const mobileOffsets = [
        ['.bm-t1', { xPercent: -14, rotation: -3 }],
        ['.bm-t2', { xPercent: 14, rotation: 3 }],
        ['.bm-t3', { xPercent: -12, rotation: -3 }],
        ['.bm-t4', { xPercent: 12, rotation: 3 }],
        ['.bm-t5', { xPercent: -14, rotation: -2 }],
        ['.bm-t6', { xPercent: 14, rotation: 2 }],
      ];
      mobileOffsets.forEach(([sel, fromVars]) => {
        const el = scope.querySelector(sel);
        if (!el) return;
        gsap.fromTo(
          el,
          { ...fromVars, opacity: 0.7 },
          {
            xPercent: 0,
            rotation: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'top 35%',
              scrub: 0.5,
            },
          }
        );
      });
    });

    return () => mm.revert();
  });

  return (
    <section className="bm" ref={ref} id="why-us" aria-labelledby="bm-title">
      <div className="bm-stage">
        <div className="bm-blueprint" aria-hidden="true" />
        <div className="site-container bm-inner">
          <header className="bm-head">
            <div>
              <span className="eyebrow">Why travel with us</span>
              <h2 id="bm-title" className="bm-title" data-gradient>
                Every moving piece, <em>brought into line.</em>
              </h2>
            </div>
            <div ref={statusRef} className="bm-status" aria-live="polite">
              <span className="bm-status-dot" aria-hidden="true" />
              <span ref={statusTextRef}>Scattered logistics</span>
            </div>
          </header>

          <div ref={gridRef} className="bm-grid">
            {tiles.map((tile) => (
              <article
                key={tile.id}
                className={`bm-tile bm-${tile.id} ${tile.kind === 'photo' ? 'bm-tile-photo' : `bm-tile-card bm-tone-${tile.tone}`}`}
              >
                {tile.kind === 'photo' ? (
                  <>
                    <img src={tile.image} alt={tile.alt} loading="lazy" decoding="async" />
                    <div className="bm-scrim" aria-hidden="true" />
                    <div className="bm-caption">
                      <span className="bm-kicker">{tile.kicker}</span>
                      <h3>{tile.title}</h3>
                      <p>{tile.text}</p>
                    </div>
                  </>
                ) : (
                  <div className="bm-card-body bm-caption">
                    <span className="bm-kicker">{tile.kicker}</span>
                    <h3>{tile.title}</h3>
                    <p>{tile.text}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrokenMosaic;
