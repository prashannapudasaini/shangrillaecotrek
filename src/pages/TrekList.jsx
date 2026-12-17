import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link, useSearch } from 'wouter';
import TrekCard from '../components/shared/TrekCard';
import NepalAtlasMap from '../components/trek/NepalAtlasMap';
import { treks } from '../data/treks';
import { getTrekLevelKey } from '../data/nepalAtlasData';
import SEO from '../components/SEO';

const getDays = (durationStr) => parseInt(durationStr, 10) || 0;

const matchesDuration = (trek, duration) => {
  if (!duration || duration === 'All') return true;
  const days = getDays(trek.duration);
  if (duration === 'under-10') return days <= 10;
  if (duration === '10-15') return days >= 10 && days <= 15;
  if (duration === '16-plus') return days >= 16;
  return true;
};

const matchesDifficulty = (trek, difficulty) => {
  if (!difficulty || difficulty === 'All') return true;
  const levelKey = getTrekLevelKey(trek).toLowerCase();
  if (levelKey === difficulty.toLowerCase()) return true;
  return trek.difficulty.toLowerCase().includes(difficulty.toLowerCase());
};

const TrekList = () => {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const urlRegion = params.get('region') || 'All';
  const urlDuration = params.get('duration') || 'All';
  const urlDifficulty = params.get('difficulty') || 'All';

  const [activeFilter, setActiveFilter] = useState(urlRegion);
  const [durationFilter, setDurationFilter] = useState(urlDuration);
  const [difficultyFilter, setDifficultyFilter] = useState(urlDifficulty);
  const [hoveredTrekId, setHoveredTrekId] = useState(null);
  const [pinnedTrekId, setPinnedTrekId] = useState(null);

  useEffect(() => {
    setActiveFilter(urlRegion);
    setDurationFilter(urlDuration);
    setDifficultyFilter(urlDifficulty);
  }, [urlRegion, urlDuration, urlDifficulty]);

  const filters = [
    'All',
    'Everest',
    'Annapurna',
    'Langtang',
    'Manaslu',
    'Mustang',
    'Dhaulagiri',
    'Dolpo',
    'Kanchenjunga',
  ];

  const filteredTreks = treks.filter((trek) => {
    const regionOk = activeFilter === 'All' || trek.region.includes(activeFilter);
    const durationOk = matchesDuration(trek, durationFilter);
    const difficultyOk = matchesDifficulty(trek, difficultyFilter);
    return regionOk && durationOk && difficultyOk;
  });

  const hasExtraFilters = durationFilter !== 'All' || difficultyFilter !== 'All';

  const resetAllFilters = () => {
    setActiveFilter('All');
    setDurationFilter('All');
    setDifficultyFilter('All');
    setPinnedTrekId(null);
  };

  const handleToggleRegion = (regionName) => {
    setPinnedTrekId(null);
    setActiveFilter((prev) => (prev === regionName ? 'All' : regionName));
  };

  const handleToggleDifficulty = (levelKey) => {
    setPinnedTrekId(null);
    setDifficultyFilter(levelKey);
  };

  return (
    <main>
      <SEO
        title="Trekking in Nepal · All 37 Guided Packages"
        description="Compare 37 guided Nepal treks across Everest, Annapurna, Langtang, Manaslu, Mustang, Dhaulagiri, Upper Dolpo, and Kanchenjunga with Shangrilla Eco Trek."
        path="/treks"
      />
      <section className="page-hero">
        <img src="/images/everest.jpg" alt="Himalayan mountain landscape" />
        <div className="site-container page-hero-content">
          <span className="eyebrow">Trekking in Nepal · {treks.length} Curated Routes</span>
          <h1>
            Explore Himalayan
            <br />
            <em>treks across Nepal.</em>
          </h1>
          <p>
            From short sunrise walks and scenic helicopter treks to classic base camps, high mountain passes, and remote border expeditions.
          </p>
        </div>
      </section>

      <section className="list-page">
        <div className="site-container">
          <div className="list-intro">
            <h2>Nepal treks shaped for every pace and goal</h2>
            <div className="prose-copy">
              <p>
                Trekking in Nepal opens green terraced hills, living mountain villages, ancient Buddhist monasteries, and snow-covered high passes. Whether you want a four-day walk near Kathmandu or a twenty-five-day remote expedition, each trip matches local guidance with comfortable logistics.
              </p>
              <p>
                Our popular Everest, Annapurna, and Langtang trails sit alongside restricted cultural corridors in Manaslu, Nar Phu, Tsum Valley, Upper Mustang, Upper Dolpo, Dhaulagiri, and Kanchenjunga.
              </p>
              <p>
                Filter by region below, then open any itinerary to compare seasons, route maps, daily walking hours, permits, and clear all-in trip costs.
              </p>
            </div>
          </div>

          <div className="filter-row" aria-label="Filter treks by region">
            {filters.map((filter) => (
              <button
                className={`filter ${activeFilter === filter ? 'active' : ''}`}
                key={filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
            {hasExtraFilters && (
              <button
                type="button"
                className="filter"
                onClick={resetAllFilters}
              >
                Clear search filters (
                {[
                  durationFilter !== 'All' ? durationFilter : null,
                  difficultyFilter !== 'All' ? difficultyFilter : null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
                )
              </button>
            )}
          </div>

          <p
            style={{
              marginBottom: '1.25rem',
              color: 'var(--ink-soft)',
              font: '500 .74rem/1 var(--mono)',
              letterSpacing: '.08em',
              textTransform: 'uppercase',
            }}
          >
            Showing {filteredTreks.length} of {treks.length} Nepal treks
          </p>

          <div className="trek-atlas-layout">
            <div className="trek-atlas-list">
              {filteredTreks.length > 0 ? (
                <div className="trek-grid">
                  {filteredTreks.map((trek) => (
                    <TrekCard
                      key={trek.id}
                      {...trek}
                      isHighlighted={(hoveredTrekId || pinnedTrekId) === trek.id}
                      onHover={setHoveredTrekId}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <h3>No treks found</h3>
                  <p>
                    No itineraries matched that exact combination of region, duration, and difficulty.
                  </p>
                  <button className="btn btn-primary" onClick={resetAllFilters}>
                    View all {treks.length} treks <ArrowUpRight size={15} />
                  </button>
                </div>
              )}
            </div>

            <div className="trek-atlas-map-col">
              <NepalAtlasMap
                allTreks={treks}
                visibleTreks={filteredTreks}
                regionFilter={activeFilter}
                difficultyFilter={difficultyFilter}
                hoveredTrekId={hoveredTrekId}
                pinnedTrekId={pinnedTrekId}
                onHoverTrek={setHoveredTrekId}
                onPinTrek={setPinnedTrekId}
                onToggleRegion={handleToggleRegion}
                onToggleDifficulty={handleToggleDifficulty}
                onResetAll={resetAllFilters}
              />
            </div>
          </div>

          <div style={{ marginTop: '4rem', textAlign: 'center' }}>
            <Link to="/contact" className="text-link">
              Need help choosing? Talk to a trek expert <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TrekList;
