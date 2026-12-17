import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowUp, ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'subscribed'
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    setStatus('subscribed');
    setErrorMessage('');
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      {/* Vector Himalayan ridge skyline transition */}
      <div className="footer-ridge" aria-hidden="true">
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" fill="none">
          <path
            d="M0 72 L0 54 L110 42 L205 56 L320 26 L418 46 L520 18 L630 48 L748 12 L845 40 L965 24 L1068 44 L1185 16 L1292 43 L1375 32 L1440 48 L1440 72 Z"
            fill="#0F2138"
          />
          <path
            d="M0 54 L110 42 L205 56 L320 26 L418 46 L520 18 L630 48 L748 12 L845 40 L965 24 L1068 44 L1185 16 L1292 43 L1375 32 L1440 48"
            stroke="rgba(227,182,58,0.45)"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div className="site-container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="brand-mark">
              <img className="brand-logo" src="/shangrilla.png" alt="Shangrilla Eco Trek logo" />
              <span className="brand-word">
                Shangrilla Eco Trek<small>Himalayan journeys</small>
              </span>
            </Link>
            <p className="footer-manifesto">
              Authentic Himalayan trekking and cultural expeditions across Nepal,
              Bhutan, and Tibet — led by licensed local teams since 2007.
            </p>
            <p className="footer-coords tabular-nums">
              27.7172° N · 85.3240° E · Kathmandu Base 1,400m
            </p>
          </div>

          <div className="footer-dispatch">
            <span className="footer-kicker">Seasonal Trail Notes</span>
            <h3>Weather windows and fixed departures</h3>
            <p>
              Twice-seasonal briefing on trail conditions, restricted-area permits,
              and small-group departures.
            </p>
            {status === 'subscribed' ? (
              <div className="footer-dispatch-confirmed" role="status">
                <Check size={16} aria-hidden="true" />
                <span>Subscribed. You will receive our next seasonal trail note.</span>
              </div>
            ) : (
              <form className="footer-dispatch-form" onSubmit={handleSubscribe} noValidate>
                <label htmlFor="footer-email" className="sr-only">
                  Email address for seasonal trail notes
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (status === 'error') setStatus('idle');
                  }}
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-invalid={status === 'error'}
                />
                <button type="submit" className="btn btn-secondary">
                  Subscribe <ArrowUpRight size={15} />
                </button>
              </form>
            )}
            {status === 'error' && (
              <p className="footer-dispatch-error" role="alert">
                {errorMessage}
              </p>
            )}
          </div>
        </div>

        <div className="footer-grid">
          <div>
            <h3 className="footer-title">Kathmandu Desk</h3>
            <div className="footer-contact">
              <span>
                <MapPin size={15} aria-hidden="true" />
                Nayabazar, Kathmandu, Nepal
              </span>
              <a href="tel:+9779851142116" className="footer-contact-link tabular-nums">
                <Phone size={15} aria-hidden="true" />
                +977 9851142116
              </a>
              <a href="mailto:info@shangrillaecotrek.com" className="footer-contact-link">
                <Mail size={15} aria-hidden="true" />
                info@shangrillaecotrek.com
              </a>
              <span className="footer-hours tabular-nums">
                Sun – Fri · 08:00 – 18:00 NPT
              </span>
            </div>
          </div>

          <div>
            <h3 className="footer-title">Regions</h3>
            <nav className="footer-links" aria-label="Trekking regions">
              <Link to="/treks?region=Everest">Everest Region</Link>
              <Link to="/treks?region=Annapurna">Annapurna Region</Link>
              <Link to="/treks?region=Langtang">Langtang Region</Link>
              <Link to="/treks?region=Manaslu">Manaslu Region</Link>
              <Link to="/treks?region=Mustang">Upper Mustang</Link>
              <Link to="/treks?region=Dhaulagiri">Dhaulagiri Circuit</Link>
              <Link to="/treks?region=Dolpo">Upper Dolpo</Link>
              <Link to="/treks?region=Kanchenjunga">Kanchenjunga</Link>
            </nav>
          </div>

          <div>
            <h3 className="footer-title">Explore</h3>
            <nav className="footer-links" aria-label="Footer navigation">
              <Link to="/treks">All Trekking Packages</Link>
              <Link to="/destinations">Himalayan Destinations</Link>
              <Link to="/about-us">Our Story &amp; Team</Link>
              <Link to="/contact">Plan a Custom Trip</Link>
            </nav>
          </div>

          <div>
            <h3 className="footer-title">Standards &amp; Licensing</h3>
            <ul className="footer-standards">
              <li>Nepal Tourism Board Licensed</li>
              <li>TAAN Member Agency</li>
              <li>NMA Certified Mountain Guides</li>
              <li>KEEP Responsible Travel Pledge</li>
            </ul>
            <Link to="/contact" className="footer-expert-link">
              Talk to a trek expert <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Shangrilla Eco Trek
            <span aria-hidden="true"> · </span>
            Registered in Nepal
          </span>
          <div className="footer-bottom-actions">
            <Link to="/about-us">Safety &amp; Ethics</Link>
            <span aria-hidden="true">·</span>
            <Link to="/contact">Direct Inquiry</Link>
            <span aria-hidden="true">·</span>
            <button type="button" className="footer-top-btn" onClick={scrollToTop}>
              Back to top <ArrowUp size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;