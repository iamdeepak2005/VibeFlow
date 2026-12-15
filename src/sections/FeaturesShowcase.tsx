import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Info } from 'lucide-react';
import { APP_FEATURES, type AppFeatureItem } from '../config/appConfig';
import { getScreenshotById } from '../config/screenshots';
import { PhoneFrame } from '../components/PhoneFrame';
import { AlbumArtwork, MockAppScreen } from '../components/MockAppScreens';

const StatusPill: React.FC<{ feature: AppFeatureItem }> = ({ feature }) => {
  const verified = feature.verificationStatus === 'verified';
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-mono ${
        verified
          ? 'bg-[#4ADE80]/10 border-[#4ADE80]/30 text-[#4ADE80]'
          : 'bg-white/[0.04] border-white/10 text-zinc-400'
      }`}
      title={feature.verificationNote}
    >
      <Info className="w-3 h-3 shrink-0" />
      <span>
        {verified ? 'Verified in Mobile App' : 'Intended Capability · Verify in Source'}
      </span>
    </div>
  );
};

const FeatureCopy: React.FC<{ feature: AppFeatureItem; align?: 'left' | 'center' }> = ({
  feature,
  align = 'left',
}) => (
  <div className={`space-y-5 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : ''}`}>
    <div className={`flex flex-wrap items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
      <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#5EEAD4]">
        {feature.eyebrow}
      </span>
      <StatusPill feature={feature} />
    </div>

    <h3 className="font-display font-black uppercase tracking-[-0.025em] leading-[0.98] text-3xl sm:text-5xl text-white">
      {feature.headline}
    </h3>

    <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
      {feature.description}
    </p>

    <ul className={`space-y-2 pt-1 ${align === 'center' ? 'inline-block text-left' : ''}`}>
      {feature.highlights.map((point) => (
        <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-400">
          <Check className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  </div>
);

export const FeaturesShowcase: React.FC = () => {
  const prefersReduced = useReducedMotion();

  return (
    <section id="features" className="relative bg-[#030406] py-20 sm:py-28 overflow-hidden">
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mb-16 sm:mb-24">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl space-y-4"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#4ADE80]">
            Our Features
          </p>
          <h2 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.95] text-4xl sm:text-6xl text-white">
            CRAFTED FOR PURE LISTENING FLOW.
          </h2>
          <p className="text-base sm:text-lg text-zinc-400 max-w-2xl">
            Every surface is shaped around album artwork, typography, and rapid access to your
            library. Feature availability flags remain centralized for verification against your
            Android codebase.
          </p>
        </motion.div>
      </div>

      {/* Distinct Asymmetric Feature Sections */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-28 sm:space-y-36">
        {APP_FEATURES.map((feature) => {
          const asset = getScreenshotById(feature.screenId);

          if (feature.layoutVariant === 'right-phone') {
            return (
              <motion.div
                key={feature.id}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6">
                  <FeatureCopy feature={feature} />
                </div>
                <div className="lg:col-span-6 relative flex justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full blur-[120px] opacity-25"
                    style={{ background: feature.accentColor }}
                  />
                  <motion.div
                    animate={prefersReduced ? undefined : { y: [0, -10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative z-10 w-[245px] sm:w-[275px] aspect-[9/19.2]"
                    style={{ transform: 'rotate(4deg)' }}
                  >
                    <PhoneFrame bezelGlow="rgba(239, 68, 68, 0.28)" className="w-full h-full">
                      <MockAppScreen asset={asset} />
                    </PhoneFrame>
                  </motion.div>
                </div>
              </motion.div>
            );
          }

          if (feature.layoutVariant === 'left-phone') {
            return (
              <motion.div
                key={feature.id}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6 order-2 lg:order-1 relative flex justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-8 rounded-full blur-[110px] opacity-20"
                    style={{ background: feature.accentColor }}
                  />
                  {/* Floating album accents */}
                  <div className="hidden sm:block absolute left-4 bottom-12 w-24 h-24 rounded-2xl overflow-hidden ring-1 ring-white/15 -rotate-12 opacity-85">
                    <AlbumArtwork variant="neon" className="w-full h-full" />
                  </div>
                  <div className="relative z-10 w-[245px] sm:w-[275px] aspect-[9/19.2]">
                    <div style={{ transform: 'rotate(-5deg)' }} className="w-full h-full">
                      <PhoneFrame bezelGlow="rgba(56, 189, 248, 0.26)" className="w-full h-full">
                        <MockAppScreen asset={asset} />
                      </PhoneFrame>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-6 order-1 lg:order-2">
                  <FeatureCopy feature={feature} />
                </div>
              </motion.div>
            );
          }

          if (feature.layoutVariant === 'dual-angled') {
            return (
              <motion.div
                key={feature.id}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-5">
                  <FeatureCopy feature={feature} />
                </div>
                <div className="lg:col-span-7 relative flex items-center justify-center min-h-[420px] sm:min-h-[490px]">
                  <div
                    aria-hidden="true"
                    className="absolute w-80 h-80 rounded-full blur-[130px] opacity-20"
                    style={{ background: feature.accentColor }}
                  />
                  <div
                    className="relative -mr-14 sm:-mr-16 mt-12 w-[200px] sm:w-[230px] aspect-[9/19.2] opacity-85 z-10"
                    style={{ transform: 'rotate(-9deg)' }}
                  >
                    <PhoneFrame className="w-full h-full">
                      <MockAppScreen asset={getScreenshotById('home')} compact />
                    </PhoneFrame>
                  </div>
                  <div
                    className="relative w-[225px] sm:w-[260px] aspect-[9/19.2] z-20"
                    style={{ transform: 'rotate(6deg)' }}
                  >
                    <PhoneFrame bezelGlow="rgba(249, 115, 22, 0.28)" className="w-full h-full">
                      <MockAppScreen asset={asset} />
                    </PhoneFrame>
                  </div>
                </div>
              </motion.div>
            );
          }

          if (feature.layoutVariant === 'split-glow') {
            return (
              <motion.div
                key={feature.id}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                <div className="lg:col-span-6 order-2 lg:order-1 relative flex justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-8 rounded-full blur-[130px] opacity-20 bg-[#4ADE80]"
                  />
                  <div className="relative z-10 w-[245px] sm:w-[275px] aspect-[9/19.2]">
                    <PhoneFrame bezelGlow="rgba(74, 222, 128, 0.25)" className="w-full h-full">
                      <MockAppScreen asset={asset} />
                    </PhoneFrame>
                  </div>
                </div>
                <div className="lg:col-span-6 order-1 lg:order-2">
                  <FeatureCopy feature={feature} />
                </div>
              </motion.div>
            );
          }

          if (feature.layoutVariant === 'lyrics-focus') {
            return (
              <motion.div
                key={feature.id}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65 }}
                className="relative rounded-[36px] border border-white/[0.08] bg-gradient-to-br from-[#0A0F14] via-[#050709] to-[#030406] p-7 sm:p-12 lg:p-16 overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#5EEAD4]/10 blur-[120px]"
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
                  <div className="lg:col-span-7 space-y-8">
                    <FeatureCopy feature={feature} />
                    <div className="space-y-2 border-l-2 border-[#5EEAD4]/40 pl-5 py-1">
                      <p className="text-xs font-mono text-zinc-500">[01:23.40]</p>
                      <p className="font-display text-xl sm:text-2xl font-bold text-white/40">
                        Drifting past the static in the dark
                      </p>
                      <p className="font-display text-2xl sm:text-3xl font-black text-white">
                        Every frequency pulls me closer
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-bold text-white/35">
                        Hold the rhythm till the morning comes
                      </p>
                    </div>
                  </div>
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="w-[240px] sm:w-[265px] aspect-[9/19.2]">
                      <PhoneFrame bezelGlow="rgba(94, 234, 212, 0.25)" className="w-full h-full">
                        <MockAppScreen asset={asset} />
                      </PhoneFrame>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          }

          // minimal-card (Offline Listening — clean honest split band)
          return (
            <motion.div
              key={feature.id}
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-t border-white/[0.08] pt-16"
            >
              <div className="lg:col-span-7">
                <FeatureCopy feature={feature} />
              </div>
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-[230px] sm:w-[250px] aspect-[9/19.2]">
                  <PhoneFrame className="w-full h-full">
                    <MockAppScreen asset={asset} />
                  </PhoneFrame>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
