import { useMemo, useState } from 'react';
import { Clock3, Mail, MapPin, Phone, Send } from 'lucide-react';
import { treks } from '../data/treks';
import SEO from '../components/SEO';

const Contact = () => {
  const initialQuery = useMemo(() => {
    if (typeof window === 'undefined') {
      return { trek: 'General Inquiry', month: '', note: '' };
    }
    const params = new URLSearchParams(window.location.search);
    const trekParam = params.get('trek') || '';
    const dateParam = params.get('date') || '';
    const modeParam = params.get('mode') || '';

    const matched = treks.find((t) => t.id === trekParam);
    const trekValue = matched ? matched.shortTitle : 'General Inquiry';
    const monthValue = /^\d{4}-\d{2}/.test(dateParam) ? dateParam.slice(0, 7) : '';

    const notes = [];
    if (matched && dateParam) {
      notes.push(`Interested in the ${matched.shortTitle} departure starting ${dateParam}.`);
    } else if (matched && (modeParam === 'private' || modeParam === 'custom')) {
      notes.push(`Looking for a customized or private itinerary for the ${matched.shortTitle}.`);
    }

    return { trek: trekValue, month: monthValue, note: notes.join(' ') };
  }, []);

  const [selectedTrek, setSelectedTrek] = useState(initialQuery.trek);
  const [estimatedDate, setEstimatedDate] = useState(initialQuery.month);
  const [message, setMessage] = useState(initialQuery.note);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main>
      <SEO
        title="Contact Himalayan Trek Experts"
        description="Ask Shangrilla Eco Trek to plan an Everest, Annapurna, Langtang, Manaslu, Bhutan, or Tibet trip that fits your time and interests."
        path="/contact"
      />
      <section className="page-hero">
        <img src="/images/hero.jpg" alt="Himalayan mountain landscape" />
        <div className="site-container page-hero-content">
          <span className="eyebrow">Speak to a Himalayan expert</span>
          <h1>
            Plan the Journey
            <br />
            <em>That Suits You.</em>
          </h1>
          <p>
            Tell us when you want to travel, how you like to walk, and what you want to see. Our team will help you compare routes and create a clear plan.
          </p>
        </div>
      </section>

      <section className="section section-paper">
        <div className="site-container contact-layout">
          <div className="contact-details">
            <div className="contact-detail">
              <MapPin size={20} />
              <div>
                <h3>Office address</h3>
                <p>Thamel Marg, Kathmandu 44600, Nepal</p>
              </div>
            </div>
            <div className="contact-detail">
              <Phone size={20} />
              <div>
                <h3>Phone &amp; WhatsApp</h3>
                <p>
                  +977 985 114 2116
                  <br />
                  +977 1 442 1111
                </p>
              </div>
            </div>
            <div className="contact-detail">
              <Mail size={20} />
              <div>
                <h3>Email address</h3>
                <p>
                  info@shangrillaecotrek.com
                  <br />
                  bookings@shangrillaecotrek.com
                </p>
              </div>
            </div>
            <div className="contact-detail">
              <Clock3 size={20} />
              <div>
                <h3>Business hours</h3>
                <p>
                  Sunday - Friday
                  <br />
                  9:00 AM - 6:00 PM (NPT)
                </p>
              </div>
            </div>
          </div>

          <div className="content-card">
            <span className="eyebrow">Start a conversation</span>
            <h2 style={{ marginTop: '.7rem' }}>Send us a message</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Full name</label>
                  <input id="name" type="text" placeholder="Your name" required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" type="email" placeholder="you@example.com" required />
                </div>
                <div className="field">
                  <label htmlFor="trek">Interested trek</label>
                  <select
                    id="trek"
                    value={selectedTrek}
                    onChange={(e) => setSelectedTrek(e.target.value)}
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    {treks.map((t) => (
                      <option key={t.id} value={t.shortTitle}>
                        {t.title}
                      </option>
                    ))}
                    <option value="Custom Itinerary">Custom Itinerary</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="date">Estimated date</label>
                  <input
                    id="date"
                    type="month"
                    value={estimatedDate}
                    onChange={(e) => setEstimatedDate(e.target.value)}
                  />
                </div>
                <div className="field full">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your trekking experience, group size, and any specific requirements..."
                    required
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '1.2rem' }}>
                Submit inquiry <Send size={16} />
              </button>
              {submitted && (
                <p className="form-status" role="status">
                  Thank you. Your inquiry is ready for our team to review.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
