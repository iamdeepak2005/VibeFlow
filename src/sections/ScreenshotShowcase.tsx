import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { SCREENSHOT_ASSETS } from '../config/screenshots';
import { PhoneFrame } from '../components/PhoneFrame';
import { MockAppScreen } from '../components/MockAppScreens';

export const ScreenshotShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const total = SCREENSHOT_ASSETS.length;
  const activeAsset = SCREENSHOT_ASSETS[activeIndex];
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const goPrev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const goNext = () => setActiveIndex((i) => (i + 1) % total);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + total) % total);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, total]);

  return (
    <section
      id="screenshots"
      className="relative py-24 sm:py-32 bg-[#030406] overflow-hidden border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-12"
        >
          <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#5EEAD4]">
            Interface Preview
          </p>
          <h2 className="font-display font-black uppercase tracking-[-0.03em] leading-[0.95] text-4xl sm:text-6xl text-white">
            INSIDE VIBE FLOW.
          </h2>
          <p className="text-base text-zinc-400">
            Explore each screen interactively. Replace any mockup directly by dropping real Android
            captures into <code className="font-mono text-xs text-zinc-300">public/screenshots/</code>.
          </p>
        </motion.div>

        {/* Interactive Screen Selector Tabs */}
        <div
          role="tablist"
          aria-label="Application screens"
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {SCREENSHOT_ASSETS.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-white text-[#030406] font-semibold shadow-lg'
                    : 'bg-white/[0.04] text-zinc-400 hover:text-white hover:bg-white/[0.08] border border-white/[0.07]'
                }`}
              >
                {item.title}
              </button>
            );
          })}
        </div>

        {/* 3D Perspective Carousel Stage */}
        <div className="relative flex items-center justify-center min-h-[520px] sm:min-h-[580px]">
          {/* Previous Preview Phone (Desktop/Tablet) */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={`Previous screen: ${SCREENSHOT_ASSETS[prevIndex].title}`}
            className="hidden md:block absolute left-4 lg:left-16 xl:left-28 w-[210px] aspect-[9/19.2] opacity-35 hover:opacity-55 transition-all duration-300 scale-90 cursor-pointer focus:outline-none"
            style={{ transform: 'perspective(1200px) rotateY(16deg) scale(0.88)' }}
          >
            <PhoneFrame className="w-full h-full">
              <MockAppScreen asset={SCREENSHOT_ASSETS[prevIndex]} compact />
            </PhoneFrame>
          </button>

          {/* Active Focal Phone */}
          <div className="relative z-20 flex flex-col items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAsset.id}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.94, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative group"
              >
                <div className="w-[260px] sm:w-[285px] aspect-[9/19.2]">
                  <PhoneFrame bezelGlow="rgba(94, 234, 212, 0.25)" className="w-full h-full">
                    <MockAppScreen asset={activeAsset} />
                  </PhoneFrame>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Open full-screen preview of ${activeAsset.title}`}
                  className="absolute right-4 bottom-4 z-50 h-9 w-9 rounded-full bg-black/75 border border-white/20 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 hover:bg-white hover:text-black transition-all cursor-pointer backdrop-blur-md"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next Preview Phone (Desktop/Tablet) */}
          <button
            type="button"
            onClick={goNext}
            aria-label={`Next screen: ${SCREENSHOT_ASSETS[nextIndex].title}`}
            className="hidden md:block absolute right-4 lg:right-16 xl:right-28 w-[210px] aspect-[9/19.2] opacity-35 hover:opacity-55 transition-all duration-300 scale-90 cursor-pointer focus:outline-none"
            style={{ transform: 'perspective(1200px) rotateY(-16deg) scale(0.88)' }}
          >
            <PhoneFrame className="w-full h-full">
              <MockAppScreen asset={SCREENSHOT_ASSETS[nextIndex]} compact />
            </PhoneFrame>
          </button>

          {/* Left / Right Arrow Buttons */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous screenshot"
            className="absolute left-0 sm:left-4 z-30 h-11 w-11 rounded-full bg-white/[0.06] border border-white/12 text-white hover:bg-white/[0.14] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next screenshot"
            className="absolute right-0 sm:right-4 z-30 h-11 w-11 rounded-full bg-white/[0.06] border border-white/12 text-white hover:bg-white/[0.14] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Active Screen Caption & Replaceability Metadata */}
        <div className="mt-8 text-center max-w-xl mx-auto space-y-2">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#4ADE80]">
            {activeAsset.subtitle}
          </p>
          <h3 className="font-display text-2xl font-bold text-white">{activeAsset.title}</h3>
          <p className="text-sm text-zinc-400">{activeAsset.description}</p>
          <p className="text-[11px] font-mono text-zinc-500 pt-1">
            Asset path: <span className="text-zinc-300">{activeAsset.replacePath}</span>{' '}
            {activeAsset.imageSrc ? '(Live image active)' : '(Replaceable mockup)'}
          </p>
        </div>
      </div>

      {/* Full-Screen Preview Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeAsset.title} full-screen preview`}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen preview"
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screenshot"
              className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-[290px] sm:w-[330px] aspect-[9/19.2]">
                <PhoneFrame bezelGlow="rgba(94, 234, 212, 0.35)" className="w-full h-full">
                  <MockAppScreen asset={activeAsset} />
                </PhoneFrame>
              </div>
              <div className="text-center">
                <p className="font-display text-lg font-bold text-white">{activeAsset.title}</p>
                <p className="text-xs text-zinc-400">{activeAsset.subtitle}</p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next screenshot"
              className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
