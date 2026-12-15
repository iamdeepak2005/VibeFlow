import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { AppVersionManifest, ReleaseEntry } from '../types/version';
import {
  compareVersions,
  formatDisplayValue,
  isManifestPublished,
  isPlaceholderValue,
  parseInstalledQueryFromSearch,
} from '../services/versionService';
import { APP_CONFIG } from '../config/appConfig';

interface VersionHistoryPageProps {
  manifest: AppVersionManifest | null;
  releases: ReleaseEntry[];
  loading: boolean;
  error: string | null;
  onRefreshManifest: () => void;
}

export const VersionHistoryPage: React.FC<VersionHistoryPageProps> = ({
  manifest,
  releases,
  loading,
  error,
  onRefreshManifest,
}) => {
  const location = useLocation();
  const [copiedHash, setCopiedHash] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [installedInput, setInstalledInput] = useState('');

  useEffect(() => {
    document.title = 'Version History — VIBE FLOW';
    window.scrollTo(0, 0);
  }, []);

  const queryParams = useMemo(
    () => parseInstalledQueryFromSearch(location.search),
    [location.search]
  );

  useEffect(() => {
    if (queryParams?.installedVersion && !installedInput) {
      setInstalledInput(queryParams.installedVersion);
    }
  }, [queryParams, installedInput]);

  const comparison = useMemo(() => {
    if (!manifest) return null;
    if (installedInput.trim()) {
      return compareVersions(manifest, { installedVersion: installedInput.trim() });
    }
    if (queryParams) {
      return compareVersions(manifest, queryParams);
    }
    return null;
  }, [manifest, installedInput, queryParams]);

  const published = isManifestPublished(manifest);

  const handleCopySha = async (hash: string) => {
    try {
      await navigator.clipboard.writeText(hash);
      setCopiedHash(hash);
      setTimeout(() => setCopiedHash(null), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleReleaseDownload = (release: ReleaseEntry) => {
    setDownloadError(null);
    if (!release.apkUrl || isPlaceholderValue(release.apkUrl)) {
      setDownloadError(
        `APK URL for v${release.version} is not configured yet. Verify /app-version.json.`
      );
      return;
    }
    const link = document.createElement('a');
    link.href = release.apkUrl;
    link.download = release.apkFileName || `vibe-flow-v${release.version}.apk`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-[#030406] pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-12">
        {/* Back link & Header */}
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#5EEAD4]">
                Release Archive
              </p>
              <h1 className="font-display font-black uppercase tracking-[-0.03em] text-4xl sm:text-6xl text-white">
                VERSION HISTORY.
              </h1>
            </div>

            <button
              type="button"
              onClick={onRefreshManifest}
              disabled={loading}
              className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 px-4 py-2 text-xs font-medium text-zinc-200 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Sync Manifest</span>
            </button>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl">
            Every published Android APK release sorted newest to oldest with SHA-256 verification
            hashes and release notes, fetched live from{' '}
            <code className="font-mono text-xs text-zinc-300">/app-version.json</code>.
          </p>
        </div>

        {error && (
          <div className="rounded-2xl bg-red-500/10 border border-red-400/25 p-4 text-sm text-red-200">
            Could not load manifest: {error}
          </div>
        )}

        {downloadError && (
          <div className="rounded-2xl bg-amber-400/10 border border-amber-400/30 p-4 text-sm text-amber-200">
            {downloadError}
          </div>
        )}

        {/* Version Comparison Checker */}
        <section className="rounded-3xl bg-[#090B0F] border border-white/[0.08] p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[#4ADE80]" />
              <h2 className="font-display text-lg font-bold text-white">
                Compare Your Installed Version
              </h2>
            </div>
            <span className="text-[11px] font-mono text-zinc-500">
              Deep-link query: ?installedVersion=X.Y.Z&amp;versionCode=N
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={installedInput}
              onChange={(e) => setInstalledInput(e.target.value)}
              placeholder="Enter installed version (e.g. 1.0.0)"
              aria-label="Installed app version"
              className="flex-1 rounded-xl bg-black/60 border border-white/12 px-4 py-3 text-sm font-mono text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#4ADE80]"
            />
            {installedInput && (
              <button
                type="button"
                onClick={() => setInstalledInput('')}
                className="rounded-xl bg-white/[0.06] hover:bg-white/[0.12] px-4 py-3 text-xs font-medium text-zinc-300 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>

          {comparison && (
            <div
              className={`rounded-2xl border p-4 text-sm space-y-1 ${
                comparison.status === 'up_to_date'
                  ? 'bg-[#4ADE80]/10 border-[#4ADE80]/30 text-[#4ADE80]'
                  : comparison.status === 'mandatory_update'
                    ? 'bg-red-500/10 border-red-400/35 text-red-200'
                    : comparison.status === 'update_available'
                      ? 'bg-amber-400/10 border-amber-400/30 text-amber-200'
                      : 'bg-white/[0.04] border-white/10 text-zinc-300'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                {comparison.status === 'up_to_date' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                )}
                <span>{comparison.title}</span>
              </div>
              <p className="text-xs opacity-90">{comparison.message}</p>
            </div>
          )}
        </section>

        {/* Release List or Honest Pre-Release Template View */}
        {!published && releases.length === 0 ? (
          <section className="rounded-3xl bg-[#090B0F] border border-white/[0.09] p-7 sm:p-10 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/10 border border-amber-400/30 px-3.5 py-1 text-xs font-mono text-amber-300">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span>Awaiting First Published APK</span>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                No APK Releases Published Yet
              </h2>
              <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed">
                The version manifest at{' '}
                <code className="font-mono text-xs text-[#5EEAD4]">/app-version.json</code> is
                currently in placeholder mode so no version numbers, APK sizes, or checksums are
                fabricated. Once you publish your first signed APK, releases will appear here
                automatically sorted newest to oldest.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4">
                <span className="text-zinc-500 block">Configured Package ID</span>
                <span className="font-mono text-zinc-200 mt-1 block break-all">
                  {manifest ? manifest.packageName : APP_CONFIG.androidPackageId}
                </span>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4">
                <span className="text-zinc-500 block">Minimum Android SDK</span>
                <span className="font-mono text-zinc-200 mt-1 block">
                  {manifest
                    ? formatDisplayValue(manifest.minimumAndroidVersion, 'Pending Gradle audit')
                    : 'Pending'}
                </span>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-4">
                <span className="text-zinc-500 block">Target APK Filename</span>
                <span className="font-mono text-zinc-200 mt-1 block">
                  {manifest?.apkFileName || 'vibe-flow-v1.0.0.apk'}
                </span>
              </div>
            </div>
          </section>
        ) : (
          <div className="space-y-6">
            {releases.map((release) => {
              const isCurrent = Boolean(release.isCurrent);
              return (
                <article
                  key={`${release.version}-${release.versionCode}`}
                  className={`rounded-3xl border p-6 sm:p-8 space-y-6 transition-colors ${
                    isCurrent
                      ? 'bg-gradient-to-br from-[#0A130E] via-[#090B0F] to-[#090B0F] border-[#4ADE80]/35 shadow-[0_24px_60px_-20px_rgba(74,222,128,0.18)]'
                      : 'bg-[#090B0F] border-white/[0.08]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
                          v{release.version}
                        </h2>
                        {isCurrent && (
                          <span className="rounded-full bg-[#4ADE80] text-[#030705] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                            Latest Release
                          </span>
                        )}
                        {release.mandatoryUpdate && (
                          <span className="rounded-full bg-red-500/20 border border-red-400/30 text-red-200 px-3 py-0.5 text-[11px] font-mono">
                            Mandatory
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-mono text-zinc-400">
                        Released {release.releaseDate} · Version Code {release.versionCode} ·{' '}
                        {release.apkSize}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleReleaseDownload(release)}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#4ADE80] hover:bg-[#3ECF6E] text-[#030705]'
                          : 'bg-white/[0.08] hover:bg-white/[0.14] text-white'
                      }`}
                    >
                      <Download className="w-4 h-4 stroke-[2.5]" />
                      <span>Download APK</span>
                    </button>
                  </div>

                  {/* Release Notes */}
                  <div className="space-y-2">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
                      What&apos;s Included
                    </h3>
                    <ul className="space-y-1.5 text-sm text-zinc-300">
                      {release.releaseNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#5EEAD4] shrink-0" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* SHA-256 */}
                  <div className="rounded-2xl bg-black/40 border border-white/[0.07] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <ShieldCheck className="w-4 h-4 text-[#5EEAD4] shrink-0" />
                      <span className="font-mono text-[11px] text-zinc-300 truncate">
                        SHA-256: {release.sha256}
                      </span>
                    </div>
                    {release.sha256 && !isPlaceholderValue(release.sha256) && (
                      <button
                        type="button"
                        onClick={() => handleCopySha(release.sha256)}
                        className="text-xs text-[#5EEAD4] hover:underline inline-flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        {copiedHash === release.sha256 ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy Hash
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
};
