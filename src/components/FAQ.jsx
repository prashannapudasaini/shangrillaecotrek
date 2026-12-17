import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { gsap } from '../lib/gsapConfig';
import { useMotion } from '../lib/motion';

const faqs = [
  [
    'Why trek in Nepal with Shangrilla Eco Trek?',
    'We combine local mountain knowledge, qualified guides, careful route planning, clear pricing, and personal support. Every trip is designed around safety and the needs of the group.',
  ],
  [
    'Can beginners trek in Nepal?',
    'Yes. New trekkers can begin with shorter walks such as Poon Hill or Langtang Valley. We match the trail, walking time, and altitude to your fitness and experience.',
  ],
  [
    'How do you choose the right trek?',
    'Our team considers your dates, walking experience, fitness, comfort at altitude, budget, and interests. This helps us recommend a route that feels challenging without becoming unsafe.',
  ],
  [
    'What is included in the booking process?',
    'After you share your preferred route and travel dates, we prepare the itinerary and price. Once you pay the required deposit, we confirm the booking and share preparation documents and trip information.',
  ],
  [
    'How do you keep trekkers safe?',
    'Routes include sensible acclimatization, licensed guides monitor changing conditions, and teams carry first-aid supplies and communication tools. The plan may change if weather or health requires it.',
  ],
  [
    'Do I need travel insurance?',
    'Yes. Your policy should cover trekking at the maximum elevation of your itinerary and include emergency helicopter evacuation, medical care, trip cancellation, and delayed or lost baggage.',
  ],
  [
    'How do you support responsible tourism?',
    'We use local staff and services, pay fair wages, reduce single-use plastic, carry refillable water solutions, protect trails, and encourage respectful contact with village communities.',
  ],
  [
    'Can I create a private or custom trip?',
    'Absolutely. We can adjust the length, lodge style, travel dates, difficulty, and activities. Private itineraries are useful for families, friends, couples, and travelers with special interests.',
  ],
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const sectionRef = useRef(null);

  useMotion(sectionRef, (scope) => {
    gsap.fromTo(
      scope.querySelectorAll('.faq-item'),
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: scope.querySelector('.faq-list'),
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

  return (
    <section className="section section-paper" ref={sectionRef}>
      <div className="site-container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Good to know</span>
            <h2 className="section-heading" style={{ marginTop: '.6rem' }} data-split="lines">
              Frequently Asked
              <br />
              <em>Questions.</em>
            </h2>
          </div>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => {
            const isOpen = openIndex === index;
            return (
              <div className={`faq-item ${isOpen ? 'is-open' : ''}`} key={question}>
                <button
                  type="button"
                  className="faq-button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span>{question}</span>
                  <ChevronDown
                    size={19}
                    className="faq-chevron"
                    aria-hidden="true"
                  />
                </button>
                <div className="faq-answer-wrap" aria-hidden={!isOpen}>
                  <div className="faq-answer">{answer}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
