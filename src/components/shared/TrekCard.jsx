import { useState } from 'react';
import { Link } from 'wouter';
import { Activity, ArrowUpRight, Clock3, Home, Mountain } from 'lucide-react';

const TrekCard = ({
  id = 'everest-base-camp',
  title,
  image,
  price,
  region,
  duration,
  altitude,
  difficulty,
  accommodation,
  description,
  isHighlighted = false,
  onHover,
}) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <article
      className={`trek-card ${isHighlighted ? 'is-map-highlighted' : ''}`}
      onMouseEnter={onHover ? () => onHover(id) : undefined}
      onMouseLeave={onHover ? () => onHover(null) : undefined}
      onFocus={onHover ? () => onHover(id) : undefined}
      onBlur={onHover ? () => onHover(null) : undefined}
    >
      <Link to={`/treks/${id}`} className="trek-card-media" aria-label={`View ${title}`}>
        {!loaded && <div className="img-skeleton" aria-hidden="true" />}
        <img
          src={image}
          alt={title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={loaded ? 'is-loaded' : ''}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
        <span className="trek-card-region">{region}</span>
        <span className="trek-card-price tabular-nums">{price}</span>
        <h3 className="trek-card-title">{title}</h3>
      </Link>
      <div className="trek-card-body">
        <div className="trek-meta">
          <span className="tabular-nums"><Clock3 size={14} aria-hidden="true" /> {duration}</span>
          <span className="tabular-nums"><Mountain size={14} aria-hidden="true" /> {altitude}</span>
          <span><Activity size={14} aria-hidden="true" /> {difficulty}</span>
          <span><Home size={14} aria-hidden="true" /> {accommodation}</span>
        </div>
        <p>{description}</p>
        <Link className="text-link trek-card-cta" to={`/treks/${id}`}>
          Explore itinerary <ArrowUpRight size={15} />
        </Link>
      </div>
    </article>
  );
};

export default TrekCard;