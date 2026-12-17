import { useEffect } from 'react';
import Hero from '../components/Hero';
import OverlapManifesto from '../components/home/OverlapManifesto';
import SignatureTreks from '../components/home/SignatureTreks';
import TrekLevelsSection from '../components/home/TrekLevelsSection';
import BrokenMosaic from '../components/home/BrokenMosaic';
import CinematicZoom from '../components/home/CinematicZoom';
import RegionsSplit from '../components/home/RegionsSplit';
import DeparturesGuide from '../components/home/DeparturesGuide';
import GoogleReviewsSection from '../components/home/GoogleReviewsSection';
import StoriesBand from '../components/home/StoriesBand';
import FAQ from '../components/FAQ';
import CinematicCTA from '../components/home/CinematicCTA';
import SEO from '../components/SEO';
import { ScrollTrigger } from '../lib/gsapConfig';

const Home = () => {
  useEffect(() => {
    let alive = true;
    const refresh = () => {
      if (alive) {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }
    };
    document.fonts?.ready?.then(refresh);
    const timer = window.setTimeout(refresh, 350);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <main className="home-main">
      <SEO
        title="Shangrilla Eco Trek"
        description="Explore guided Nepal treks, Bhutan tours, Tibet journeys, luxury trips, peak climbs, and private Himalayan adventures with a trusted local team."
        path="/"
      />
      <Hero />
      <div className="overlap-pair">
        <OverlapManifesto />
        <SignatureTreks />
      </div>
      <TrekLevelsSection />
      <CinematicZoom />
      <RegionsSplit />
      <DeparturesGuide />
      <BrokenMosaic />
      <GoogleReviewsSection />
      <StoriesBand />
      <FAQ />
      <CinematicCTA />
    </main>
  );
};

export default Home;
