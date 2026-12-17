import { useMemo, useState } from 'react';
import { Link } from 'wouter';
import { ArrowUpRight, MapPin, Star } from 'lucide-react';
import GoogleGIcon from '../shared/GoogleGIcon';
import {
  GOOGLE_BUSINESS_SUMMARY,
  REVIEW_DESTINATIONS,
  getDestinationReviewCounts,
  getGoogleReviewsByDestination,
} from '../../data/googleReviews';

const DESTINATION_LABELS = {
  All: 'All Destinations',
  Everest: 'Everest Region',
  Annapurna: 'Annapurna Region',
  Langtang: 'Langtang Region',
  Manaslu: 'Manaslu Region',
  Mustang: 'Upper Mustang',
  Dhaulagiri: 'Dhaulagiri',
  Dolpo: 'Dolpo',
  Kanchenjunga: 'Kanchenjunga',
};

const GoogleReviewsSection = () => {
  const [selectedDestination, setSelectedDestination] = useState('All');
  const [showAllInAllMode, setShowAllInAllMode] = useState(false);

  const counts = useMemo(() => getDestinationReviewCounts(), []);
  const filteredReviews = useMemo(
    () => getGoogleReviewsByDestination(selectedDestination),
    [selectedDestination]
  );

  const displayedReviews = useMemo(() => {
    if (selectedDestination !== 'All' || showAllInAllMode) return filteredReviews;
    return filteredReviews.slice(0, 6);
  }, [filteredReviews, selectedDestination, showAllInAllMode]);

  const handleSelectDestination = (dest) => {
    setSelectedDestination(dest);
    if (dest !== 'All') setShowAllInAllMode(false);
  };

  return (
    <section
      className="gr-section"
      id="google-reviews"
      aria-labelledby="google-reviews-title"
    >
      <div className="site-container">
        <header className="gr-header">
          <div className="gr-heading-col">
            <span className="gr-kicker">
              <GoogleGIcon size={15} />
              <span>Verified Google Reviews · Select by Destination</span>
            </span>
            <h2 id="google-reviews-title" className="gr-title">
              Real feedback from <em>every valley we guide.</em>
            </h2>
            <p className="gr-subtitle">
              Choose a destination below to read Google reviews written specifically by trekkers who walked that route with Shangrilla Eco Trek.
            </p>
          </div>

          <div className="gr-summary-card" aria-label="Google Business Rating Summary">
            <div className="gr-summary-brand">
              <GoogleGIcon size={24} />
              <div>
                <strong>{GOOGLE_BUSINESS_SUMMARY.name}</strong>
                <small>{GOOGLE_BUSINESS_SUMMARY.location}</small>
              </div>
            </div>
            <div className="gr-summary-score">
              <span className="gr-score-num tabular-nums">
                {GOOGLE_BUSINESS_SUMMARY.rating.toFixed(1)}
              </span>
              <div>
                <div className="gr-stars" aria-label="Rated 4.9 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={15} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <small>Based on {GOOGLE_BUSINESS_SUMMARY.totalReviews} Google reviews</small>
              </div>
            </div>
          </div>
        </header>

        {/* Destination selector tabs */}
        <div
          className="gr-filter-bar"
          role="tablist"
          aria-label="Filter Google reviews by destination"
        >
          {REVIEW_DESTINATIONS.map((dest) => {
            const isActive = selectedDestination === dest;
            return (
              <button
                key={dest}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`gr-filter-btn ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelectDestination(dest)}
              >
                <span>{DESTINATION_LABELS[dest] || dest}</span>
                <span className="gr-filter-count tabular-nums">{counts[dest]}</span>
              </button>
            );
          })}
        </div>

        {/* Review cards grid */}
        <div className="gr-grid" role="tabpanel" aria-label={`Google reviews for ${DESTINATION_LABELS[selectedDestination]}`}>
          {displayedReviews.map((review) => (
            <article key={review.id} className="gr-card">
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
                      {review.country}
                      {review.localGuide ? ' · Local Guide' : ''}
                    </span>
                  </div>
                </div>
                <GoogleGIcon size={17} />
              </div>

              <div className="gr-rating-row">
                <div className="gr-stars" aria-label={`${review.rating} out of 5 stars`}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={14} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <span className="gr-date">{review.dateLabel} · {review.seasonDate}</span>
              </div>

              <h3 className="gr-card-title">{review.title}</h3>
              <p className="gr-card-body">{review.body}</p>

              <div className="gr-card-foot">
                <Link to={`/treks/${review.trekId}`} className="gr-trek-chip">
                  <MapPin size={12} aria-hidden="true" />
                  <span>{review.destination} · {review.trekTitle}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </Link>
                <span className="gr-trip-type">{review.tripType}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Toggle for All Destinations view or link to destination */}
        {selectedDestination === 'All' && filteredReviews.length > 6 && (
          <div className="gr-more-row">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setShowAllInAllMode((prev) => !prev)}
            >
              {showAllInAllMode
                ? 'Show Fewer Reviews'
                : `Show All ${filteredReviews.length} Destination Reviews`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default GoogleReviewsSection;
