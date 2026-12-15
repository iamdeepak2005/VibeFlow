import React, { useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, Link } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';
import { HomePage } from './pages/HomePage';
import { VersionHistoryPage } from './pages/VersionHistoryPage';
import { SupportPage } from './pages/SupportPage';
import { LegalPage } from './pages/LegalPage';
import { useVersionManifest } from './hooks/useVersionManifest';
import {
  compareVersions,
  isManifestPublished,
  parseInstalledQueryFromSearch,
  triggerApkFileDownload,
} from './services/versionService';

const AppShell: React.FC = () => {
  const { manifest, releases, loading, error, refresh } = useVersionManifest();
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [downloadAutoStarted, setDownloadAutoStarted] = useState(false);
  const location = useLocation();

  const handleDownloadClick = () => {
    const started =
      manifest && isManifestPublished(manifest)
        ? triggerApkFileDownload(
            manifest.apkUrl,
            manifest.apkFileName || `vibe-flow-v${manifest.latestVersion}.apk`
          )
        : false;
    setDownloadAutoStarted(started);
    setDownloadModalOpen(true);
  };

  const deepLinkQuery = useMemo(
    () => parseInstalledQueryFromSearch(location.search),
    [location.search]
  );

  const deepLinkComparison = useMemo(() => {
    if (!manifest || !deepLinkQuery) return null;
    return compareVersions(manifest, deepLinkQuery);
  }, [manifest, deepLinkQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#030406] text-white">
      <Navbar onDownloadClick={handleDownloadClick} />

      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                manifest={manifest}
                loading={loading}
                error={error}
                comparisonResult={deepLinkComparison}
                onDownloadClick={handleDownloadClick}
                onRefreshManifest={refresh}
              />
            }
          />
          <Route
            path="/versions"
            element={
              <VersionHistoryPage
                manifest={manifest}
                releases={releases}
                loading={loading}
                error={error}
                onRefreshManifest={refresh}
              />
            }
          />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/privacy" element={<LegalPage mode="privacy" />} />
          <Route path="/terms" element={<LegalPage mode="terms" />} />
          <Route
            path="*"
            element={
              <main className="min-h-[75vh] flex flex-col items-center justify-center px-6 text-center space-y-5 pt-20">
                <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#5EEAD4]">404</p>
                <h1 className="font-display text-4xl sm:text-6xl font-black uppercase">
                  PAGE NOT FOUND.
                </h1>
                <Link
                  to="/"
                  className="rounded-full bg-[#4ADE80] text-[#030705] font-bold text-sm px-6 py-3"
                >
                  Return Home
                </Link>
              </main>
            }
          />
        </Routes>
      </div>

      <Footer manifest={manifest} />

      <DownloadModal
        open={downloadModalOpen}
        onClose={() => {
          setDownloadModalOpen(false);
          setDownloadAutoStarted(false);
        }}
        manifest={manifest}
        autoStarted={downloadAutoStarted}
      />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
