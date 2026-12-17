import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const AboutCompany = () => {
  const sectionRef = useRef(null);
  const [yearsCount, setYearsCount] = useState(19);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const proxy = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal-img',
        { clipPath: 'inset(0 0 100% 0)', scale: 1.06 },
        {
          clipPath: 'inset(0 0 0% 0)',
          scale: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.split',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.about-copy-stagger',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.split',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.to(proxy, {
        val: 19,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.split-image-note',
          start: 'top 92%',
          once: true,
        },
        onUpdate: () => setYearsCount(Math.round(proxy.val)),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-white" id="about" ref={sectionRef}>
      <div className="site-container split">
        <div className="split-image">
          <img
            className="about-reveal-img"
            src="/images/trekkers.jpg"
            alt="Local trekking guides in the Himalayas"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <div className="split-image-note">
            <strong className="tabular-nums">{yearsCount}+ years</strong>
            <span>of Himalayan experience</span>
          </div>
        </div>

        <div>
          <span className="eyebrow about-copy-stagger">Nepal-based travel experts</span>
          <h2 className="section-heading about-copy-stagger" style={{ margin: '.65rem 0 1.2rem' }}>
            Your Trusted Partner for
            <br />
            <em>Himalayan Adventures.</em>
          </h2>
          <div className="prose-copy">
            <p className="about-copy-stagger">
              Shangrilla Eco Trek creates carefully guided journeys through Nepal, Bhutan, and
              Tibet. Our local team combines mountain experience with warm, practical
              service for trekkers of every level.
            </p>
            <p className="about-copy-stagger">
              We plan walks, climbs, cultural tours, luxury holidays, and private trips
              around real needs: suitable distances, sound acclimatization, comfortable
              stays, and dependable support. Our guides are trained in wilderness first
              aid and understand both mountain safety and local culture.
            </p>
            <p className="about-copy-stagger">
              Our approach is simple: fair prices, honest information, responsible
              travel, and 24-hour assistance before and during your journey. We aim to
              protect Himalayan environments while helping local families and businesses
              benefit from tourism.
            </p>
          </div>
          <Link
            to="/about-us"
            className="text-link about-copy-stagger"
            style={{ marginTop: '1.35rem' }}
          >
            Discover our story <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;