import { Activity, ArrowUpRight, CalendarDays, Globe2, Languages, MapPin, Mountain, Star, Users } from 'lucide-react';
import { Link } from 'wouter';
import TrekCard from '../components/shared/TrekCard';
import GoogleGIcon from '../components/shared/GoogleGIcon';
import { regions } from '../data/regions';
import { treks } from '../data/treks';
import { getGoogleReviewsByDestination } from '../data/googleReviews';
import SEO from '../components/SEO';

const Destination = () => (
  <main>
    <SEO
      title="Nepal Trekking Regions · 8 Himalayan Destinations"
      description="Explore Everest, Annapurna, Langtang, Manaslu, Mustang, Dhaulagiri, Upper Dolpo, and Kanchenjunga trekking regions with Shangrilla Eco Trek."
      path="/destinations"
    />
    <section className="page-hero">
      <img src="/images/mustang.jpg" alt="Nepal Himalayan landscape" />
      <div className="site-container page-hero-content">
        <span className="eyebrow">Nepal, Bhutan, and Tibet</span>
        <h1>
          Find Your Place
          <br />
          <em>in the Himalayas.</em>
        </h1>
        <p>
          Explore famous peaks, sacred valleys, living villages, and high mountain paths shaped for every kind of traveler.
        </p>
      </div>
    </section>

    <section className="section section-paper">
      <div className="site-container">
        <div
          className="detail-layout"
          style={{ padding: 0, gridTemplateColumns: 'minmax(0, 1.5fr) minmax(280px, .75fr)' }}
        >
          <div>
            <span className="eyebrow">The country between</span>
            <h2 className="section-heading" style={{ margin: '.8rem 0 1.5rem' }}>
              Where every valley
              <br />
              <em>changes the view.</em>
            </h2>
            <div className="prose-copy">
              <p>
                Nepal is a compact country with remarkable range: rice terraces and warm foothills rise toward glacier valleys, sacred passes, and eight of the world’s highest peaks. Each region has a different climate, culture, and walking rhythm.
              </p>
              <p>
                Bhutan offers quiet trails, Buddhist festivals, mountain villages, and strong conservation values. Tibet brings vast plateaus, historic monasteries, and wide Himalayan landscapes. Together, these destinations provide trips for trekkers, climbers, families, culture lovers, and luxury travelers.
              </p>
              <p>
                The best route is not always the longest or most famous. We compare your time, fitness, season, comfort with altitude, and travel interests before recommending a journey.
              </p>
            </div>
            <h3 style={{ margin: '3rem 0 1rem', font: '400 2rem var(--serif)' }}>
              The main trekking seasons
            </h3>
            <div className="season-grid">
              <div className="season-card">
                <h3>Spring · March to May</h3>
                <p>
                  Warmer days, accessible trails, and rhododendron color. Higher routes are popular before the monsoon arrives.
                </p>
              </div>
              <div className="season-card">
                <h3>Autumn · September to November</h3>
                <p>
                  Often the clearest period after the rains, with stable weather and crisp mountain visibility.
                </p>
              </div>
              <div className="season-card">
                <h3>Winter and monsoon</h3>
                <p>
                  Lower routes and rain-shadow areas can still work, but the itinerary needs more weather and access flexibility.
                </p>
              </div>
            </div>
          </div>

          <aside className="content-card" style={{ alignSelf: 'start' }}>
            <h3 style={{ marginBottom: '1.4rem' }}>Nepal at a glance</h3>
            <div className="glance-list">
              <div className="glance">
                <MapPin className="glance-icon" size={18} />
                <div>
                  <small>Capital</small>
                  <strong>Kathmandu</strong>
                </div>
              </div>
              <div className="glance">
                <Users className="glance-icon" size={18} />
                <div>
                  <small>Population</small>
                  <strong>About 30 million</strong>
                </div>
              </div>
              <div className="glance">
                <Languages className="glance-icon" size={18} />
                <div>
                  <small>Language</small>
                  <strong>Nepali; English common in tourism</strong>
                </div>
              </div>
              <div className="glance">
                <Globe2 className="glance-icon" size={18} />
                <div>
                  <small>Currency</small>
                  <strong>Nepalese rupee (NPR)</strong>
                </div>
              </div>
              <div className="glance">
                <Mountain className="glance-icon" size={18} />
                <div>
                  <small>Highest point</small>
                  <strong>Mount Everest, 8,848.86m</strong>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div style={{ marginTop: '7rem' }}>
          <span className="eyebrow">Choose your landscape · 5 Featured + 3 Remote Regions</span>
          <h2 className="section-heading" style={{ margin: '.8rem 0 2rem' }}>
            Eight regions to
            <br />
            <em>explore in Nepal.</em>
          </h2>
          <div className="feature-grid">
            {regions.map((region) => (
              <article className="feature" id={region.id} key={region.id}>
                <div className="feature-icon">
                  <MapPin size={19} />
                </div>
                <h3>{region.title}</h3>
                <p>{region.description}</p>
                <a className="text-link" href={`#${region.id}-guide`}>
                  Read below <Activity size={15} />
                </a>
              </article>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '5rem' }}>
          {regions.map((region) => {
            const regionKey = region.title.replace(' Region', '');
            const allRegionTreks = treks.filter((trek) => trek.region === regionKey);
            const regionTreks = allRegionTreks.slice(0, 3);
            const regionReviews = getGoogleReviewsByDestination(regionKey).slice(0, 3);

            return (
              <article
                className="content-card"
                id={`${region.id}-guide`}
                key={region.id}
                style={{ marginBottom: '2rem' }}
              >
                <div className="section-head" style={{ marginBottom: '1.5rem' }}>
                  <div>
                    <span className="eyebrow">
                      Destination guide {region.featured ? '· Featured' : '· Remote Wilderness'}
                    </span>
                    <h2 style={{ marginTop: '.7rem' }}>{region.title}</h2>
                  </div>
                  <img
                    src={region.image}
                    alt={`${region.title} mountains`}
                    style={{ width: '180px', height: '120px', objectFit: 'cover' }}
                  />
                </div>

                <div className="two-col-list">
                  <div className="prose-copy">
                    <h3>Geography and culture</h3>
                    <p>{region.geography}</p>
                    <p>{region.culture}</p>
                    <h3>What to see</h3>
                    <p>{region.attractions}</p>
                  </div>
                  <div className="prose-copy">
                    <h3>Trekking opportunities</h3>
                    <p>{region.opportunities}</p>
                    <h3>Best season</h3>
                    <p>{region.bestSeason}</p>
                    <h3>Difficulty expectations</h3>
                    <p>{region.difficulty}</p>
                    <div style={{ marginTop: '1.2rem' }}>
                      <CalendarDays
                        size={17}
                        style={{ verticalAlign: 'middle', marginRight: '.4rem', color: 'var(--brass)' }}
                      />
                      Check current permits and transport with our team before booking.
                    </div>
                  </div>
                </div>

                <div className="trek-grid" style={{ marginTop: '2rem' }}>
                  {regionTreks.map((trek) => (
                    <TrekCard key={trek.id} {...trek} />
                  ))}
                </div>

                {allRegionTreks.length > 3 && (
                  <div style={{ marginTop: '1.25rem', textAlign: 'right' }}>
                    <Link to={`/treks?region=${encodeURIComponent(regionKey)}`} className="text-link">
                      View all {allRegionTreks.length} treks in {region.title} <ArrowUpRight size={15} />
                    </Link>
                  </div>
                )}

                {/* Google Reviews strictly for this destination */}
                {regionReviews.length > 0 && (
                  <div className="dest-gr-block">
                    <div className="dest-gr-head">
                      <span className="gr-kicker">
                        <GoogleGIcon size={14} />
                        <span>Google Reviews · {region.title} Only</span>
                      </span>
                      <span className="dest-gr-count">
                        Verified feedback from {regionKey} trekkers
                      </span>
                    </div>
                    <div className="dest-gr-grid">
                      {regionReviews.map((review) => (
                        <div key={review.id} className="gr-card dest-gr-card">
                          <div className="gr-card-top">
                            <div className="gr-reviewer">
                              <span
                                className="gr-avatar"
                                style={{ backgroundColor: review.avatarColor }}
                                aria-hidden="true"
                              >
                                {review.initials}
                              </span>
                              <div>
                                <strong className="gr-author">{review.author}</strong>
                                <span className="gr-author-meta">
                                  {review.country} · {review.seasonDate}
                                </span>
                              </div>
                            </div>
                            <GoogleGIcon size={15} />
                          </div>
                          <div className="gr-rating-row">
                            <div className="gr-stars" aria-label="5 out of 5 stars">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star key={star} size={13} fill="currentColor" aria-hidden="true" />
                              ))}
                            </div>
                            <span className="gr-date">{review.trekTitle}</span>
                          </div>
                          <h4 className="gr-card-title">{review.title}</h4>
                          <p className="gr-card-body">{review.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  </main>
);

export default Destination;
