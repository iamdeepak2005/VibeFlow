import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import type { AppVersionManifest } from '../types/version';
import {
  formatDisplayValue,
  isManifestPublished,
  triggerApkFileDownload,
} from '../services/versionService';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
  manifest: AppVersionManifest | null;
  autoStarted?: boolean;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({
  open,
  onClose,
  manifest,
  autoStarted = false,
}) => {
  const [copiedHash, setCopiedHash] = useState(false);
  const [downloadTriggered, setDownloadTriggered] = useState(autoStarted);

  const published = isManifestPublished(manifest);

  useEffect(() => {
    if (!open) {
      setDownloadTriggered(false);
      setCopiedHash(false);
      return;
    }
    setDownloadTriggered(autoStarted);
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [open, autoStarted, onClose]);

  const handleTriggerApkDownload = () => {
    if (!manifest || !published || !manifest.apkUrl) return;
    const started = triggerApkFileDownload(
      manifest.apkUrl,
      manifest.apkFileName || `vibe-flow-v${manifest.latestVersion}.apk`
    );
    if (started) {
      setDownloadTriggered(true);
    }
  };

  const handleCopySha = async () => {
    if (!manifest?.sha256) return;
    try {
      await navigator.clipboard.writeText(manifest.sha256);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg rounded-3xl bg-[#0B0D12] border border-white/12 p-6 sm:p-8 shadow-2xl overflow-hidden"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close download modal"
              className="absolute right-5 top-5 p-2 rounded-full bg-white/[0.06] text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {published && manifest ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-2xl bg-[#4ADE80]/15 border border-[#4ADE80]/30 flex items-center justify-center text-[#4ADE80]">
                    {downloadTriggered ? (
                      <CheckCircle2 className="w-6 h-6" />
                    ) : (
                      <Download className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-[#4ADE80]">
                      {downloadTriggered ? 'Download Started' : 'Official Android APK'}
                    </p>
                    <h3 id="download-modal-title" className="font-display text-2xl font-bold">
                      VIBE FLOW v{manifest.latestVersion}
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/[0.07] p-3">
                    <span className="text-zinc-500 block">APK Size</span>
                    <span className="font-mono text-white font-medium mt-0.5 block">
                      {manifest.apkSize}
                    </span>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] border border-white/[0.07] p-3">
                    <span className="text-zinc-500 block">Android Support</span>
                    <span className="font-mono text-white font-medium mt-0.5 block">
                      {formatDisplayValue(manifest.minimumAndroidVersion, 'Check manifest')}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-zinc-400 inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#5EEAD4]" />
                      SHA-256 Verification Hash
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySha}
                      className="text-[11px] text-[#5EEAD4] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedHash ? (
                        <>
                          <Check className="w-3 h-3" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <p className="font-mono text-[11px] text-zinc-300 break-all">
                    {manifest.sha256}
                  </p>
                </div>

                <div className="space-y-2.5 text-xs text-zinc-300">
                  <p className="font-semibold text-white">How to install the APK on Android:</p>
                  <ol className="list-decimal list-inside space-y-1.5 text-zinc-400">
                    <li>Open the downloaded <code className="text-zinc-200">.apk</code> from your browser notifications or Files app.</li>
                    <li>If prompted, allow <strong className="text-zinc-200">Install unknown apps</strong> for your browser.</li>
                    <li>Confirm installation and open VIBE FLOW.</li>
                  </ol>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleTriggerApkDownload}
                    className="flex-1 rounded-full bg-[#4ADE80] hover:bg-[#3ECF6E] text-[#030705] font-bold text-sm py-3.5 px-5 inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 stroke-[2.5]" />
                    <span>{downloadTriggered ? 'Download Again' : 'Download APK Now'}</span>
                  </button>
                  <Link
                    to="/support#install"
                    onClick={onClose}
                    className="rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-white font-medium text-sm py-3.5 px-5 inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>Install Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-2xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-300">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-amber-300">
                      Pre-Release Manifest
                    </p>
                    <h3 id="download-modal-title" className="font-display text-2xl font-bold">
                      APK Release Pending
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  No signed VIBE FLOW APK has been published to{' '}
                  <code className="font-mono text-xs text-[#5EEAD4] bg-white/[0.06] px-1.5 py-0.5 rounded">
                    /app-version.json
                  </code>{' '}
                  yet. Rather than serving a broken or fabricated download, this portal switches on
                  direct APK downloads automatically as soon as your first release metadata and APK
                  file are configured.
                </p>

                <div className="rounded-2xl bg-white/[0.04] border border-white/[0.08] p-4 space-y-2 text-xs text-zinc-400">
                  <div className="flex items-center gap-2 text-white font-medium">
                    <Smartphone className="w-4 h-4 text-[#4ADE80]" />
                    <span>Android Sideload Readiness</span>
                  </div>
                  <p>
                    Once published, visitors will be able to download the versioned APK directly,
                    verify its SHA-256 hash, and follow Android sideloading instructions from here.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <Link
                    to="/support#install"
                    onClick={onClose}
                    className="flex-1 rounded-full bg-white text-[#030406] font-semibold text-sm py-3 px-5 inline-flex items-center justify-center gap-1.5 hover:bg-zinc-200 transition-colors"
                  >
                    <span>Installation Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/versions"
                    onClick={onClose}
                    className="rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-white font-medium text-sm py-3 px-5 inline-flex items-center justify-center transition-colors"
                  >
                    Version Manifest
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
