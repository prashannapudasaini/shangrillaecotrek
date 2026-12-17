import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'wouter';
import { gsap } from '../../lib/gsapConfig';
import { useMotion } from '../../lib/motion';

const departures = [
  { trek: 'Everest Base Camp', start: 'Oct 15, 2026', end: 'Oct 30, 2026', duration: '16 Days', price: '$1,499', type: 'Small Group', spots: '4 spots left' },
  { trek: 'Annapurna Base Camp', start: 'Nov 02, 2026', end: 'Nov 15, 2026', duration: '14 Days', price: '$1,250', type: 'Small Group', spots: 'Available' },
  { trek: 'Langtang Valley', start: 'Oct 10, 2026', end: 'Oct 19, 2026', duration: '10 Days', price: '$760', type: 'Small Group', spots: '2 spots left' },
  { trek: 'Manaslu Circuit', start: 'Nov 01, 2026', end: 'Nov 18, 2026', duration: '18 Days', price: '$1,350', type: 'Small Group', spots: 'Available' },
];

const DeparturesGuide = () => {
  const ref = useRef(null);

  useMotion(ref, (scope) => {
    const rules = scope.querySelectorAll('.dg-row-rule');
    gsap.fromTo(
      rules,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.85,
        stagger: 0.09,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: scope.querySelector('.dg-list'),
          start: 'top 86%',
          once: true,
        },
      }
    );
  });

  return (
    <section className="dg" ref={ref} id="departures" aria-labelledby="dg-title">
      <div className="site-container">
        <div className="dg-head">
          <div>
            <span className="eyebrow">Travel with company · 2026</span>
            <h2 id="dg-title" className="dg-title" data-split="lines">
              Fixed <em>Departures.</em>
            </h2>
          </div>
          <p className="dg-intro" data-split="words">
            Guaranteed small-group dates with licensed guides, full logistics, and
            transparent pricing for solo travelers and friends.
          </p>
        </div>

        <div className="dg-list" role="table" aria-label="Upcoming fixed departure dates">
          <div className="dg-row dg-row-head" role="row">
            <span role="columnheader">Trek</span>
            <span role="columnheader">Dates</span>
            <span role="columnheader">Duration</span>
            <span role="columnheader">Availability</span>
            <span role="columnheader">Price</span>
            <span role="columnheader" className="sr-only">Action</span>
          </div>
          {departures.map((d) => (
            <div className="dg-row" role="row" key={d.trek}>
              <span className="dg-row-rule" aria-hidden="true" />
              <div className="dg-cell-trek" role="cell">
                <strong>{d.trek}</strong>
                <small>{d.type}</small>
              </div>
              <div className="dg-cell-dates tabular-nums" role="cell" data-scramble>
                {d.start} – {d.end}
              </div>
              <div className="dg-cell-dur tabular-nums" role="cell">{d.duration}</div>
              <div className="dg-cell-spots" role="cell">
                <span className={`dg-pill ${d.spots.includes('left') ? 'is-urgent' : ''}`}>
                  {d.spots}
                </span>
              </div>
              <div className="dg-cell-price tabular-nums" role="cell" data-scramble>
                {d.price}
              </div>
              <div className="dg-cell-cta" role="cell">
                <Link to="/contact" className="dg-join-btn" data-magnetic="0.25">
                  <span>Join</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeparturesGuide;
