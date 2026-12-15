import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { FeaturesShowcase } from '../sections/FeaturesShowcase';
import { ScreenshotShowcase } from '../sections/ScreenshotShowcase';
import { DownloadSection } from '../sections/DownloadSection';
import type { AppVersionManifest, VersionComparisonResult } from '../types/version';

interface HomePageProps {
  manifest: AppVersionManifest | null;
  loading: boolean;
  error: string | null;
  comparisonResult: VersionComparisonResult | null;
  onDownloadClick: () => void;
  onRefreshManifest: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  manifest,
  loading,
  error,
  comparisonResult,
  onDownloadClick,
  onRefreshManifest,
}) => {
  const location = useLocation();

  useEffect(() => {
    document.title = 'VIBE FLOW — Your Music. Your Vibe.';
  }, []);

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1);
      const target = document.getElementById(id);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
      }
      return;
    }
    window.scrollTo(0, 0);
  }, [location.hash]);

  const handleExploreClick = () => {
    const aboutEl = document.getElementById('about');
    if (aboutEl) {
      aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      <HeroSection
        manifest={manifest}
        comparisonResult={comparisonResult}
        onDownloadClick={onDownloadClick}
        onExploreClick={handleExploreClick}
      />
      <AboutSection />
      <FeaturesShowcase />
      <ScreenshotShowcase />
      <DownloadSection
        manifest={manifest}
        loading={loading}
        error={error}
        deepLinkResult={comparisonResult}
        onDownloadClick={onDownloadClick}
        onRefreshManifest={onRefreshManifest}
      />
    </main>
  );
};
