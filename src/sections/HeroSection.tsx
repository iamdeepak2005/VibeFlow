import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2, AlertTriangle, Sparkles } from 'lucide-react';
import { ConcentricRings } from '../components/ConcentricRings';
import { PhoneFrame } from '../components/PhoneFrame';
import { MockAppScreen } from '../components/MockAppScreens';
import { getScreenshotById } from '../config/screenshots';
import type { AppVersionManifest, VersionComparisonResult } from '../types/version';
import { formatDisplayValue, isManifestPublished } from '../services/versionService';

interface HeroSectionProps {
  manifest: AppVersionManifest | null;
  comparisonResult: VersionComparisonResult | null;
  onDownloadClick: () => void;
  onExploreClick: () => void;
}

const AndroidIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67c-.19-.29-.55-.38-.84-.22-.3.16-.42.54-.26.85l1.84 3.18C3.58 11.01 1.72 13.84 1.5 17.1h21c-.22-3.26-2.08-6.09-4.9-7.62zM7.5 14.2a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2zm9 0a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2z" />
  </svg>
);

export const HeroSection: React.FC<HeroSectionProps> = ({
  manifest,
  comparisonResult,
  onDownloadClick,
  onExploreClick,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 20, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 20, mass: 0.5 });

  // Depth parallax transforms for surrounding hero phones
  const centerX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const centerY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const leftFarX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const leftFarY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const leftInnerX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const leftInnerY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);

  const leftBottomX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const leftBottomY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const rightMidX = useTransform(smoothX, [-0.5, 0.5], [-20, 20]);
  const rightMidY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);

  const rightBottomX = useTransform(smoothX, [-0.5, 0.5], [-26, 26]);
  const rightBottomY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const published = isManifestPublished(manifest);
  const versionDisplay = published && manifest ? `v${manifest.latestVersion}` : 'Pre-release';
  const sizeDisplay = manifest
    ? formatDisplayValue(manifest.apkSize, 'Pending build')
    : 'Loading…';
  const androidDisplay = manifest
    ? formatDisplayValue(manifest.minimumAndroidVersion, 'Android (Pending minSdk)')
    : 'Android';

  const playerAsset = getScreenshotById('player');
  const libraryAsset = getScreenshotById('library');
  const lyricsAsset = getScreenshotById('lyrics');
  const playlistsAsset = getScreenshotById('playlists');
  const homeAsset = getScreenshotById('home');
  const offlineAsset = getScreenshotById('offline');

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] lg:min-h-[920px] xl:min-h-[960px] w-full overflow-hidden bg-[#030406] pt-24 sm:pt-28 pb-12 lg:pb-0 flex flex-col items-center justify-between"
    >
      {/* Concentric radiating rings centered behind headline */}
      <ConcentricRings ringCount={6} centerY="36%" />

      {/* Top Deep-Link Update Comparison Banner (when app passes ?installedVersion=...) */}
      {comparisonResult && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-30 mx-auto max-w-xl px-4 mb-4"
        >
          <div
            className={`rounded-full border px-4 py-2 text-xs flex items-center justify-center gap-2 backdrop-blur-md ${
              comparisonResult.status === 'up_to_date'
                ? 'bg-[#4ADE80]/10 border-[#4ADE80]/30 text-[#4ADE80]'
                : comparisonResult.status === 'mandatory_update'
                  ? 'bg-red-500/15 border-red-400/40 text-red-200'
                  : 'bg-amber-400/10 border-amber-400/30 text-amber-200'
            }`}
          >
            {comparisonResult.status === 'up_to_date' ? (
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            ) : comparisonResult.status === 'mandatory_update' ? (
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
            )}
            <span className="truncate">{comparisonResult.message}</span>
            {comparisonResult.canUpdate && (
              <button
                type="button"
                onClick={onDownloadClick}
                className="underline font-semibold shrink-0 cursor-pointer"
              >
                Update
              </button>
            )}
          </div>
        </motion.div>
      )}

      {/* Center Editorial Headline & CTAs */}
      <div className="relative z-30 mx-auto max-w-4xl px-5 text-center mt-4 sm:mt-8 lg:mt-10">
        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black uppercase tracking-[-0.03em] leading-[0.93] text-white text-[clamp(3rem,8.5vw,6.25rem)] drop-shadow-[0_12px_40px_rgba(0,0,0,0.9)]"
        >
          YOUR MUSIC.
          <br />
          YOUR VIBE.
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-base sm:text-lg text-zinc-300 font-normal tracking-wide"
        >
          Experience music without boundaries.
        </motion.p>

        {/* Primary & Secondary CTAs */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={onDownloadClick}
            className="inline-flex items-center gap-2.5 rounded-full bg-[#4ADE80] hover:bg-[#3ECF6E] text-[#030705] font-bold text-sm sm:text-base px-6 py-3.5 transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] shadow-[0_12px_36px_-8px_rgba(74,222,128,0.55)] cursor-pointer"
          >
            <AndroidIcon className="w-4 h-4" />
            <span>Download for Android</span>
          </button>

          <button
            type="button"
            onClick={onExploreClick}
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-zinc-200 text-[#050608] font-semibold text-sm sm:text-base px-6 py-3.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <span>Explore VIBE FLOW</span>
            <ArrowDown className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Dynamic Manifest Metadata Pill */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.28 }}
          className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] px-4 py-1.5 text-xs text-zinc-300 backdrop-blur-sm"
        >
          <span className="inline-flex items-center gap-1.5 font-mono">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                published ? 'bg-[#4ADE80]' : 'bg-amber-400'
              }`}
            />
            {versionDisplay}
          </span>
          <span className="text-white/20">•</span>
          <span className="font-mono text-zinc-400">{sizeDisplay}</span>
          <span className="text-white/20">•</span>
          <span className="text-zinc-400">{androidDisplay}</span>
          <span className="hidden sm:inline text-white/20">•</span>
          <a
            href="#download"
            className="hidden sm:inline-flex items-center gap-1 text-[#5EEAD4] hover:underline font-medium"
          >
            Release details <ArrowRight className="w-3 h-3" />
          </a>
        </motion.div>
      </div>

      {/* DESKTOP 3D FLOATING SMARTPHONE STAGE (Recreating RESONATE composition) */}
      <div
        className="hidden lg:block relative w-full max-w-[1440px] h-[470px] xl:h-[510px] mt-10 xl:mt-12 pointer-events-none select-none"
        style={{ perspective: '1600px' }}
        aria-hidden="true"
      >
        {/* 1. Far-Left Mid Phone (Chrome / Silver Now Playing) */}
        <motion.div
          style={{ x: prefersReduced ? 0 : leftFarX, y: prefersReduced ? 0 : leftFarY }}
          animate={prefersReduced ? undefined : { y: [0, -10, 0] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-6 xl:left-4 -top-24 z-10 w-[210px] xl:w-[232px] aspect-[9/19.2]"
        >
          <div style={{ transform: 'rotate(-11deg) rotateY(16deg)' }} className="w-full h-full">
            <PhoneFrame bezelGlow="rgba(226, 232, 240, 0.14)" className="w-full h-full">
              <MockAppScreen asset={offlineAsset} screenOverride="player" compact />
            </PhoneFrame>
          </div>
        </motion.div>

        {/* 2. Inner-Left Deeper Phone (Amber Lyrics / Player) */}
        <motion.div
          style={{ x: prefersReduced ? 0 : leftInnerX, y: prefersReduced ? 0 : leftInnerY }}
          animate={prefersReduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          className="absolute left-[18%] xl:left-[20%] -top-4 z-[8] w-[162px] xl:w-[178px] aspect-[9/19.2] opacity-95"
        >
          <div style={{ transform: 'rotate(-5deg) rotateY(10deg)' }} className="w-full h-full">
            <PhoneFrame className="w-full h-full">
              <MockAppScreen asset={lyricsAsset} compact />
            </PhoneFrame>
          </div>
        </motion.div>

        {/* 3. Bottom-Left Foreground Phone (Ocean Personal Library) */}
        <motion.div
          style={{ x: prefersReduced ? 0 : leftBottomX, y: prefersReduced ? 0 : leftBottomY }}
          animate={prefersReduced ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 7.8, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
          className="absolute left-[1.5%] xl:left-[4.5%] -bottom-28 z-20 w-[228px] xl:w-[250px] aspect-[9/19.2]"
        >
          <div style={{ transform: 'rotate(13deg) rotateY(12deg)' }} className="w-full h-full">
            <PhoneFrame bezelGlow="rgba(56, 189, 248, 0.22)" className="w-full h-full">
              <MockAppScreen asset={libraryAsset} compact />
            </PhoneFrame>
          </div>
        </motion.div>

        {/* 4. CENTER HERO FOCAL PHONE (Crimson Afterglow Now Playing) */}
        <motion.div
          style={{ x: prefersReduced ? 0 : centerX, y: prefersReduced ? 0 : centerY }}
          animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 -translate-x-1/2 -bottom-24 z-[25] w-[268px] xl:w-[292px] aspect-[9/19.2]"
        >
          <div style={{ transform: 'rotateX(4deg)' }} className="w-full h-full">
            <PhoneFrame bezelGlow="rgba(239, 68, 68, 0.34)" className="w-full h-full">
              <MockAppScreen asset={playerAsset} />
            </PhoneFrame>
          </div>
        </motion.div>

        {/* 5. Deep Background Tiny Accent Phone (depth scale) */}
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 9.2, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden xl:block absolute right-[25%] bottom-4 z-[5] w-[108px] aspect-[9/19.2] opacity-55 blur-[0.4px]"
        >
          <div style={{ transform: 'rotate(4deg)' }} className="w-full h-full">
            <PhoneFrame showStatusBar={false} gloss={false} className="w-full h-full p-[5px] rounded-[20px]">
              <MockAppScreen asset={getScreenshotById('spotify-import')} compact />
            </PhoneFrame>
          </div>
        </motion.div>

        {/* 6. Right-Mid Floating Phone (Neon Velocity Playlists) */}
        <motion.div
          style={{ x: prefersReduced ? 0 : rightMidX, y: prefersReduced ? 0 : rightMidY }}
          animate={prefersReduced ? undefined : { y: [0, -11, 0] }}
          transition={{ duration: 7.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="absolute right-[2.5%] xl:right-[6%] -top-16 z-15 w-[206px] xl:w-[228px] aspect-[9/19.2]"
        >
          <div style={{ transform: 'rotate(11deg) rotateY(-16deg)' }} className="w-full h-full">
            <PhoneFrame bezelGlow="rgba(249, 115, 22, 0.25)" className="w-full h-full">
              <MockAppScreen asset={playlistsAsset} screenOverride="player" compact />
            </PhoneFrame>
          </div>
        </motion.div>

        {/* 7. Bottom-Right Foreground Phone (Solar Gold Home Screen) */}
        <motion.div
          style={{ x: prefersReduced ? 0 : rightBottomX, y: prefersReduced ? 0 : rightBottomY }}
          animate={prefersReduced ? undefined : { y: [0, 10, 0] }}
          transition={{ duration: 8.1, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
          className="absolute -right-8 xl:-right-2 -bottom-32 z-20 w-[224px] xl:w-[244px] aspect-[9/19.2]"
        >
          <div style={{ transform: 'rotate(-12deg) rotateY(-12deg)' }} className="w-full h-full">
            <PhoneFrame bezelGlow="rgba(245, 158, 11, 0.24)" className="w-full h-full">
              <MockAppScreen asset={homeAsset} compact />
            </PhoneFrame>
          </div>
        </motion.div>
      </div>

      {/* MOBILE / TABLET OPTIMIZED HERO PHONES (Zero text overlap, crisp horizontal containment) */}
      <div className="lg:hidden relative w-full max-w-md mx-auto mt-10 px-4 flex items-end justify-center h-[330px] sm:h-[380px] overflow-hidden pointer-events-none select-none">
        {/* Left angled peek phone */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: -24, rotate: -10 }}
          animate={{ opacity: 0.85, x: 0, rotate: -10 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="w-[148px] sm:w-[172px] aspect-[9/19.2] -mr-10 mb-[-36px] z-10"
        >
          <PhoneFrame className="w-full h-full">
            <MockAppScreen asset={libraryAsset} compact />
          </PhoneFrame>
        </motion.div>

        {/* Center hero phone */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="w-[186px] sm:w-[216px] aspect-[9/19.2] -mb-10 z-20"
        >
          <PhoneFrame bezelGlow="rgba(239, 68, 68, 0.35)" className="w-full h-full">
            <MockAppScreen asset={playerAsset} compact />
          </PhoneFrame>
        </motion.div>

        {/* Right angled peek phone */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: 24, rotate: 10 }}
          animate={{ opacity: 0.85, x: 0, rotate: 10 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="w-[148px] sm:w-[172px] aspect-[9/19.2] -ml-10 mb-[-36px] z-10"
        >
          <PhoneFrame className="w-full h-full">
            <MockAppScreen asset={playlistsAsset} screenOverride="player" compact />
          </PhoneFrame>
        </motion.div>
      </div>

      {/* Bottom fade gradient into next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030406] to-transparent z-30"
      />
    </section>
  );
};
