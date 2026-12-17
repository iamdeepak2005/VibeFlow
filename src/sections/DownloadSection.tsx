import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  Copy,
  Download,
  History,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { APP_CONFIG } from '../config/appConfig';
import type { AppVersionManifest, VersionComparisonResult } from '../types/version';
import {
  compareVersions,
  formatDisplayValue,
  isManifestPublished,
  isPlaceholderValue,
} from '../services/versionService';

interface DownloadSectionProps {
  manifest: AppVersionManifest | null;
  loading: boolean;
  error: string | null;
  deepLinkResult: VersionComparisonResult | null;
  onDownloadClick: () => void;
  onRefreshManifest: () => void;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({
  manifest,
  loading,
  error,
  deepLinkResult,
  onDownloadClick,
  onRefreshManifest,
}) => {
  const prefersReduced = useReducedMotion();
  const [copiedSha, setCopiedSha] = useState(false);
  const [manualVersion, setManualVersion] = useState('');

  const published = isManifestPublished(manifest);

  const qrTargetUrl = useMemo(() => {
    if (typeof window !== 'undefined' && window.location.origin) {
      return `${window.location.origin}/#download`;
    }
    return isPlaceholderValue(APP_CONFIG.productionDomain)
      ? 'https://vibeeflow.netlify.app/#download'
      : `${APP_CONFIG.productionDomain}/#download`;
  }, []);

  const manualComparison = useMemo(() => {
    if (!manifest || !manualVersion.trim()) return null;
    return compareVersions(manifest, { installedVersion: manualVersion.trim() });
  }, [manifest, manualVersion]);

  const activeComparison = manualComparison ?? deepLinkResult;

  const handleCopySha = async () => {
    if (!manifest?.sha256 || isPlaceholderValue(manifest.sha256)) return;
    try {
      await navigator.clipboard.writeText(manifest.sha256);
      setCopiedSha(true);
      setTimeout(() => setCopiedSha(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="download"
      className="relative py-24 sm:py-36 bg-[#030406] border-t border-white/[0.07] overflow-hidden"
    >
      {/* Subtle emerald aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[900px] h-[420px] rounded-full blur-[160px] opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(74,222,128,0.28) 0%, rgba(94,234,212,0.12) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Headline Block */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-4xl mx-auto space-y-6 mb-14"
        >
          <BrandLogo size="lg" />
          <h2 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.94] text-4xl sm:text-6xl lg:text-7xl text-white">
            YOUR NEXT FAVOURITE LISTEN STARTS HERE.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto">
            Direct Android APK downloads powered dynamically by{' '}
            <code className="font-mono text-xs text-[#5EEAD4]">/app-version.json</code>.
          </p>
        </motion.div>

        {/* Main Release + QR Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Release Metadata & Actions */}
          <div className="lg:col-span-8 rounded-[32px] bg-[#090B0F] border border-white/[0.09] p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-mono border ${
                      published
                        ? 'bg-[#4ADE80]/10 border-[#4ADE80]/30 text-[#4ADE80]'
                        : 'bg-amber-400/10 border-amber-400/30 text-amber-300'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        published ? 'bg-[#4ADE80]' : 'bg-amber-400'
                      }`}
                    />
                    {published && manifest
                      ? `Latest Release · v${manifest.latestVersion}`
                      : 'Manifest Template · Awaiting First APK'}
                  </span>

                  {manifest?.mandatoryUpdate && (
                    <span className="rounded-full bg-red-500/15 border border-red-400/30 px-3 py-1 text-xs font-mono text-red-300">
                      Mandatory Update
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onRefreshManifest}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>Refresh manifest</span>
                </button>
              </div>

              {error && (
                <div className="rounded-2xl bg-red-500/10 border border-red-400/25 p-4 text-xs text-red-200">
                  Unable to reach <code>/app-version.json</code>: {error}
                </div>
              )}

              {/* Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-500 block">
                    Version
                  </span>
                  <span className="font-mono text-sm sm:text-base font-semibold text-white mt-1 block">
                    {published && manifest ? `v${manifest.latestVersion}` : 'Pending'}
                  </span>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-500 block">
                    APK Size
                  </span>
                  <span className="font-mono text-sm sm:text-base font-semibold text-white mt-1 block">
                    {manifest ? formatDisplayValue(manifest.apkSize, 'Pending build') : '—'}
                  </span>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-500 block">
                    Release Date
                  </span>
                  <span className="font-mono text-sm sm:text-base font-semibold text-white mt-1 block">
                    {manifest ? formatDisplayValue(manifest.releaseDate, 'Pending') : '—'}
                  </span>
                </div>
                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-4">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-500 block">
                    Android Min
                  </span>
                  <span className="font-mono text-sm sm:text-base font-semibold text-white mt-1 block">
                    {manifest
                      ? formatDisplayValue(manifest.minimumAndroidVersion, 'Inspect Gradle')
                      : '—'}
                  </span>
                </div>
              </div>

              {/* SHA-256 Checksum Bar */}
              <div className="rounded-2xl bg-white/[0.025] border border-white/[0.07] p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-zinc-400 inline-flex items-center gap-1.5 font-medium">
                    <ShieldCheck className="w-4 h-4 text-[#5EEAD4]" />
                    SHA-256 Checksum
                  </span>
                  {manifest?.sha256 && !isPlaceholderValue(manifest.sha256) && (
                    <button
                      type="button"
                      onClick={handleCopySha}
                      className="text-xs text-[#5EEAD4] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedSha ? (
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
                <p className="font-mono text-xs text-zinc-300 break-all">
                  {manifest
                    ? formatDisplayValue(
                        manifest.sha256,
                        'Checksum will populate automatically once a signed APK is published.'
                      )
                    : 'Loading checksum…'}
                </p>
              </div>

              {/* Release Notes */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                  Release Notes
                </h3>
                <ul className="space-y-1.5 text-sm text-zinc-300">
                  {(manifest?.releaseNotes ?? ['Loading release notes…']).map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#4ADE80] shrink-0" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Primary & Secondary Download Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/[0.07]">
              <button
                type="button"
                onClick={onDownloadClick}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#4ADE80] hover:bg-[#3ECF6E] text-[#030705] font-bold text-sm sm:text-base px-7 py-4 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-[0_12px_34px_-8px_rgba(74,222,128,0.5)] cursor-pointer"
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span>DOWNLOAD FOR ANDROID</span>
              </button>

              <Link
                to="/versions"
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/10 text-white font-semibold text-sm sm:text-base px-6 py-4 transition-colors"
              >
                <History className="w-4 h-4" />
                <span>VIEW ALL VERSIONS</span>
              </Link>
            </div>
          </div>

          {/* Right Column: QR Code + App-to-Web Version Checker */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* QR Card */}
            <div className="rounded-[32px] bg-[#090B0F] border border-white/[0.09] p-6 sm:p-8 flex flex-col items-center text-center gap-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400">
                <Smartphone className="w-4 h-4 text-[#5EEAD4]" />
                <span>Scan on Android</span>
              </div>

              <div className="p-4 rounded-2xl bg-white shadow-xl">
                <QRCodeSVG
                  value={qrTargetUrl}
                  size={156}
                  bgColor="#FFFFFF"
                  fgColor="#030406"
                  level="M"
                />
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Point your phone camera here to open the official VIBE FLOW download page directly on
                your Android device.
              </p>
            </div>

            {/* Version Comparison Widget (Transparent App Integration) */}
            <div className="flex-1 rounded-[32px] bg-[#090B0F] border border-white/[0.09] p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#4ADE80]" />
                <h3 className="font-display text-base font-bold text-white">
                  Check Installed Version
                </h3>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Mobile browsers cannot inspect installed APKs directly. VIBE FLOW can open{' '}
                <code className="font-mono text-[11px] text-zinc-300">
                  ?installedVersion=1.0.0
                </code>{' '}
                or you can enter your installed version below to compare against the manifest:
              </p>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={manualVersion}
                  onChange={(e) => setManualVersion(e.target.value)}
                  placeholder="e.g. 1.0.0"
                  aria-label="Installed VIBE FLOW version"
                  className="flex-1 rounded-xl bg-black/50 border border-white/12 px-3.5 py-2.5 text-sm font-mono text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#4ADE80]"
                />
              </div>

              {activeComparison && (
                <div
                  className={`rounded-2xl border p-3.5 text-xs space-y-1 ${
                    activeComparison.status === 'up_to_date'
                      ? 'bg-[#4ADE80]/10 border-[#4ADE80]/30 text-[#4ADE80]'
                      : activeComparison.status === 'mandatory_update'
                        ? 'bg-red-500/10 border-red-400/30 text-red-200'
                        : activeComparison.status === 'update_available'
                          ? 'bg-amber-400/10 border-amber-400/30 text-amber-200'
                          : 'bg-white/[0.04] border-white/10 text-zinc-300'
                  }`}
                >
                  <p className="font-semibold">{activeComparison.title}</p>
                  <p className="opacity-90 leading-relaxed">{activeComparison.message}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
