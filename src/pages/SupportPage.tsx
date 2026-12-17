import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronDown,
  Download,
  HelpCircle,
  Mail,
  RefreshCw,
  Shield,
  Wrench,
} from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { isPlaceholderValue } from '../services/versionService';

const FAQS = [
  {
    q: 'Why is VIBE FLOW distributed as an Android APK?',
    a: 'Direct APK distribution lets you download signed builds straight from the official release manifest without store delays, and keeps older versions accessible on the Version History page.',
  },
  {
    q: 'How can I verify that an APK download is authentic?',
    a: 'Every published release includes a SHA-256 checksum inside /app-version.json and on the Download and Version History pages. Compare your downloaded file hash against the published checksum before installing.',
  },
  {
    q: 'Can the website automatically detect which version is installed on my phone?',
    a: 'No. Standard Android mobile browsers block websites from reading installed apps for security reasons. Instead, the VIBE FLOW app can check /app-version.json directly or pass its installed version to the website via URL query parameters.',
  },
  {
    q: 'Does VIBE FLOW support Spotify import and synchronized lyrics?',
    a: 'Yes. Starting in v1.1.0, VIBE FLOW supports native playlist import across 9 platforms (including private Spotify & Apple Music Web Sign-In) and automatic LRCLIB lyrics supporting Enhanced word-level LRC, line-synced timestamps, and plain lyrics fallback.',
  },
];

export const SupportPage: React.FC = () => {
  const location = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    document.title = 'Support & Installation Guide — VIBE FLOW';
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.hash]);

  const emailIsPlaceholder = isPlaceholderValue(APP_CONFIG.supportEmail);

  return (
    <main className="min-h-screen bg-[#030406] pt-28 pb-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-14">
        {/* Header */}
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#5EEAD4]">
            Help Center
          </p>
          <h1 className="font-display font-black uppercase tracking-[-0.03em] text-4xl sm:text-6xl text-white">
            SUPPORT & GUIDES.
          </h1>
          <p className="text-base text-zinc-400 max-w-2xl">
            Installation walkthroughs, update verification, troubleshooting steps, and legal
            policies for VIBE FLOW.
          </p>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { label: 'Install APK', href: '#install' },
              { label: 'Updates', href: '#update' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Troubleshooting', href: '#troubleshooting' },
              { label: 'Contact', href: '#contact' },
              { label: 'Privacy & Terms', href: '#legal' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Installation Instructions */}
        <section id="install" className="scroll-mt-28 rounded-3xl bg-[#090B0F] border border-white/[0.08] p-6 sm:p-9 space-y-5">
          <div className="flex items-center gap-3">
            <Download className="w-5 h-5 text-[#4ADE80]" />
            <h2 className="font-display text-2xl font-bold text-white">
              Android APK Installation Instructions
            </h2>
          </div>
          <ol className="space-y-3 text-sm text-zinc-300 list-decimal list-inside leading-relaxed">
            <li>
              Download the official signed <code className="font-mono text-xs text-[#5EEAD4]">.apk</code> file from the{' '}
              <Link to="/#download" className="text-[#4ADE80] hover:underline">
                Download section
              </Link>{' '}
              or{' '}
              <Link to="/versions" className="text-[#4ADE80] hover:underline">
                Version History
              </Link>
              .
            </li>
            <li>
              Optionally verify the file&apos;s SHA-256 checksum matches the hash published on the
              website.
            </li>
            <li>
              Tap the completed download notification (or open your Android{' '}
              <strong className="text-white">Files</strong> app &rarr; Downloads).
            </li>
            <li>
              If Android prompts you, open <strong className="text-white">Settings</strong> and
              enable <strong className="text-white">Allow from this source</strong> for your browser
              or file manager.
            </li>
            <li>Tap <strong className="text-white">Install</strong>, then launch VIBE FLOW.</li>
          </ol>
        </section>

        {/* Update Instructions */}
        <section id="update" className="scroll-mt-28 rounded-3xl bg-[#090B0F] border border-white/[0.08] p-6 sm:p-9 space-y-4">
          <div className="flex items-center gap-3">
            <RefreshCw className="w-5 h-5 text-[#5EEAD4]" />
            <h2 className="font-display text-2xl font-bold text-white">
              Updating VIBE FLOW
            </h2>
          </div>
          <p className="text-sm text-zinc-300 leading-relaxed">
            VIBE FLOW checks the centralized manifest at{' '}
            <code className="font-mono text-xs text-[#5EEAD4]">/app-version.json</code> for new
            releases. When an update is available:
          </p>
          <ul className="space-y-2 text-sm text-zinc-400 list-disc list-inside">
            <li>
              Download the newer <code className="font-mono text-xs text-zinc-200">.apk</code>{' '}
              without uninstalling your current VIBE FLOW app so your local settings and playlists
              remain intact.
            </li>
            <li>
              Install the new APK directly over the existing installation when signed with the same
              release certificate.
            </li>
            <li>
              If an update is marked <strong className="text-white">Mandatory</strong>, upgrade
              before continuing to avoid API or playback compatibility issues.
            </li>
          </ul>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-28 space-y-4">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-5 h-5 text-[#4ADE80]" />
            <h2 className="font-display text-2xl font-bold text-white">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-[#090B0F] border border-white/[0.08] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-white/[0.02]"
                  >
                    <span className="font-display text-base font-semibold text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-zinc-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed border-t border-white/[0.05] pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Troubleshooting */}
        <section id="troubleshooting" className="scroll-mt-28 rounded-3xl bg-[#090B0F] border border-white/[0.08] p-6 sm:p-9 space-y-5">
          <div className="flex items-center gap-3">
            <Wrench className="w-5 h-5 text-[#5EEAD4]" />
            <h2 className="font-display text-2xl font-bold text-white">Troubleshooting</h2>
          </div>
          <div className="space-y-4 text-sm">
            <div>
              <h3 className="font-semibold text-white">&ldquo;App not installed&rdquo; error</h3>
              <p className="text-zinc-400 mt-1">
                Verify you have enough free storage, confirm your device meets the minimum Android
                version listed in the release manifest, or uninstall any conflicting debug build
                signed with a different keystore before installing the production APK.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white">Play Protect warning on sideloaded APK</h3>
              <p className="text-zinc-400 mt-1">
                Android displays an informational prompt for apps installed outside Google Play.
                Confirm the APK was downloaded from this official domain and verify its SHA-256
                checksum before proceeding.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white">Lyrics not syncing for a track</h3>
              <p className="text-zinc-400 mt-1">
                Synchronized lyrics depend on timestamped entries returned by LRCLIB. Tracks without
                timestamped records may display plain lyrics or no lyrics.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 rounded-3xl bg-[#090B0F] border border-white/[0.08] p-6 sm:p-9 space-y-4">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-[#4ADE80]" />
            <h2 className="font-display text-2xl font-bold text-white">Contact Information</h2>
          </div>
          <p className="text-sm text-zinc-400">
            Reach out for release issues, bug reports, or APK verification questions:
          </p>
          <div className="rounded-2xl bg-black/40 border border-white/[0.07] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
            <span className="text-zinc-400">Support Mailbox</span>
            <span className="font-mono text-white">
              {APP_CONFIG.supportEmail}
              {emailIsPlaceholder && (
                <span className="ml-2 text-xs text-amber-300">(Replace placeholder before launch)</span>
              )}
            </span>
          </div>
        </section>

        {/* Legal Links */}
        <section id="legal" className="scroll-mt-28 rounded-3xl bg-[#090B0F] border border-white/[0.08] p-6 sm:p-9 space-y-4">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#5EEAD4]" />
            <h2 className="font-display text-2xl font-bold text-white">
              Privacy Policy & Terms
            </h2>
          </div>
          <p className="text-sm text-zinc-400">
            Review the editable policy templates before public release:
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/privacy"
              className="rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
            >
              Read Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors"
            >
              Read Terms &amp; Conditions
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};
