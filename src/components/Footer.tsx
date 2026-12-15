import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { APP_CONFIG } from '../config/appConfig';
import type { AppVersionManifest } from '../types/version';
import { isManifestPublished } from '../services/versionService';

interface FooterProps {
  manifest: AppVersionManifest | null;
}

export const Footer: React.FC<FooterProps> = ({ manifest }) => {
  const published = isManifestPublished(manifest);

  return (
    <footer className="border-t border-white/[0.08] bg-[#030406] pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.07]">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              {APP_CONFIG.tagline} Official APK distribution and automated update manifest for
              VIBE FLOW on Android.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/10 px-3 py-1 text-xs font-mono text-zinc-300">
              <span
                className={`h-2 w-2 rounded-full ${
                  published ? 'bg-[#4ADE80]' : 'bg-amber-400'
                }`}
              />
              <span>
                {published && manifest
                  ? `Latest Release: v${manifest.latestVersion}`
                  : 'Status: Awaiting First APK Release'}
              </span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/#about" className="hover:text-white transition-colors">
                  About VIBE FLOW
                </Link>
              </li>
              <li>
                <Link to="/#features" className="hover:text-white transition-colors">
                  Our Features
                </Link>
              </li>
              <li>
                <Link to="/#screenshots" className="hover:text-white transition-colors">
                  App Screenshots
                </Link>
              </li>
              <li>
                <Link to="/#download" className="hover:text-white transition-colors">
                  Download APK
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Releases
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/versions" className="hover:text-white transition-colors">
                  Version History
                </Link>
              </li>
              <li>
                <a
                  href="/app-version.json"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors font-mono text-xs"
                >
                  /app-version.json
                </a>
              </li>
              <li>
                <Link to="/support#install" className="hover:text-white transition-colors">
                  Install Guide
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Support & Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/support" className="hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} {APP_CONFIG.publisherName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            Manifest-driven release portal · Android APK distribution
          </p>
        </div>
      </div>
    </footer>
  );
};
