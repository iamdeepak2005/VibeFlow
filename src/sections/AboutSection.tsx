import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PhoneFrame } from '../components/PhoneFrame';
import { AlbumArtwork, MockAppScreen } from '../components/MockAppScreens';
import { getScreenshotById } from '../config/screenshots';

export const AboutSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const homeAsset = getScreenshotById('home');

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 lg:py-40 bg-[#030406] overflow-hidden"
    >
      {/* Subtle radial ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full opacity-20 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(94,234,212,0.22) 0%, rgba(74,222,128,0.08) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Editorial Copy */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-xs font-mono uppercase tracking-[0.22em] text-[#5EEAD4]">
              About VIBE FLOW
            </p>
            <h2 className="font-display font-black tracking-[-0.03em] leading-[0.95] text-4xl sm:text-6xl lg:text-7xl uppercase text-white">
              MORE THAN
              <br />
              JUST MUSIC.
            </h2>
            <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-xl">
              VIBE FLOW brings your music, playlists and listening experience together in one
              beautifully designed application.
            </p>

            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-white/[0.08] max-w-md">
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-white">120 Hz+</p>
                <p className="text-xs text-zinc-500 mt-0.5">Max panel refresh</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-white">LRCLIB</p>
                <p className="text-xs text-zinc-500 mt-0.5">Enhanced &amp; synced lyrics</p>
              </div>
              <div>
                <p className="font-display text-xl sm:text-2xl font-bold text-white">Direct</p>
                <p className="text-xs text-zinc-500 mt-0.5">In-app JSON updates</p>
              </div>
            </div>
          </motion.div>

          {/* Large Editorial Phone Display with floating album tiles */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            {/* Floating album artwork satellites */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute left-4 lg:left-2 top-12 w-24 h-24 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/15 -rotate-6 z-0 opacity-85"
            >
              <AlbumArtwork variant="ocean" className="w-full h-full" />
            </motion.div>

            <motion.div
              animate={prefersReduced ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 7.4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute right-4 lg:right-2 bottom-16 w-28 h-28 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/15 rotate-6 z-20 opacity-90"
            >
              <AlbumArtwork variant="crimson" className="w-full h-full" />
            </motion.div>

            <div className="relative z-10 w-[260px] sm:w-[290px] aspect-[9/19.2]">
              <PhoneFrame bezelGlow="rgba(94, 234, 212, 0.22)" className="w-full h-full">
                <MockAppScreen asset={homeAsset} />
              </PhoneFrame>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
