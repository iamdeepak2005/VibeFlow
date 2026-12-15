import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  useEffect(() => {
    document.title = isPrivacy
      ? 'Privacy Policy — VIBE FLOW'
      : 'Terms & Conditions — VIBE FLOW';
    window.scrollTo(0, 0);
  }, [isPrivacy]);

  return (
    <main className="min-h-screen bg-[#030406] pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8">
        <Link
          to="/support"
          className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Support</span>
        </Link>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#5EEAD4]">
            Legal Template
          </p>
          <h1 className="font-display font-black uppercase tracking-[-0.03em] text-4xl sm:text-5xl text-white">
            {isPrivacy ? 'PRIVACY POLICY.' : 'TERMS & CONDITIONS.'}
          </h1>
          <p className="text-xs font-mono text-zinc-500">
            Effective Date: {APP_CONFIG.legalEffectiveDate} · Publisher: {APP_CONFIG.publisherName}
          </p>
        </div>

        <div className="rounded-2xl bg-amber-400/10 border border-amber-400/30 p-4 flex items-start gap-3 text-xs text-amber-200 leading-relaxed">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <strong>Editable Launch Template:</strong> {APP_CONFIG.legalEntityNotice} Review all
            bracketed placeholders before deploying publicly.
          </div>
        </div>

        {isPrivacy ? (
          <article className="space-y-6 text-sm text-zinc-300 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-white">1. Overview</h2>
              <p>
                This Privacy Policy explains how {APP_CONFIG.publisherName} (&ldquo;we&rdquo;,
                &ldquo;our&rdquo;) handles information on the official VIBE FLOW website and inside
                the VIBE FLOW Android application. [INSERT LEGAL ENTITY / JURISDICTION DETAILS].
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-white">
                2. Website & APK Downloads
              </h2>
              <p>
                Visiting this website and fetching <code className="font-mono text-xs">/app-version.json</code>{' '}
                does not require creating an account. Standard web hosting access logs (such as IP
                address and user agent) may be processed by our hosting provider (Netlify) and any
                external APK distribution CDN you configure. [CONFIRM LOGGING &amp; ANALYTICS TOOLS
                IF ENABLED].
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-white">
                3. Third-Party Services (Spotify & LRCLIB)
              </h2>
              <p>
                Where implemented in the mobile application, optional Spotify connection and LRCLIB
                lyrics lookups interact with those third-party services under their respective
                privacy policies. [VERIFY EXACT DATA FLOWS IN THE ANDROID APPLICATION SOURCE].
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-white">4. Contact</h2>
              <p>
                For privacy inquiries, contact{' '}
                <span className="font-mono text-white">{APP_CONFIG.supportEmail}</span>.
              </p>
            </section>
          </article>
        ) : (
          <article className="space-y-6 text-sm text-zinc-300 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-white">1. Acceptance of Terms</h2>
              <p>
                By downloading or using VIBE FLOW, you agree to these Terms &amp; Conditions
                established by {APP_CONFIG.publisherName}. [INSERT LEGAL ENTITY NAME AND
                JURISDICTION].
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-white">
                2. Application License & Distribution
              </h2>
              <p>
                Official VIBE FLOW Android APK builds are provided exclusively through this website
                and authorized release channels listed in{' '}
                <code className="font-mono text-xs">/app-version.json</code>. Users are responsible
                for verifying SHA-256 checksums prior to installation.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-white">
                3. Third-Party Audio & Services
              </h2>
              <p>
                Any third-party integrations, including Spotify connections or LRCLIB lyric metadata,
                remain subject to the terms of those external providers. Offline availability
                depends strictly on what the underlying audio provider permits.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-bold text-white">4. Contact</h2>
              <p>
                Questions regarding these terms may be sent to{' '}
                <span className="font-mono text-white">{APP_CONFIG.supportEmail}</span>.
              </p>
            </section>
          </article>
        )}
      </div>
    </main>
  );
};
