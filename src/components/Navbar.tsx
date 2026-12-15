import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { APP_CONFIG } from '../config/appConfig';

interface NavbarProps {
  onDownloadClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onDownloadClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith('/#')) {
      const targetId = href.slice(2);
      if (location.pathname === '/') {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      navigate(href);
      return;
    }
    navigate(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#030406]/80 backdrop-blur-xl border-b border-white/[0.07] py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-6">
          {/* Left: Brand + Primary Links */}
          <div className="flex items-center gap-8 lg:gap-10">
            <Link
              to="/"
              aria-label="VIBE FLOW Home"
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80] rounded-md"
            >
              <BrandLogo />
            </Link>

            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
              {APP_CONFIG.navLinks.map((item) => {
                const isActive =
                  item.href === location.pathname ||
                  (item.href.startsWith('/#') &&
                    location.pathname === '/' &&
                    location.hash === item.href.slice(1));
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className={`text-sm font-medium transition-colors cursor-pointer ${
                      isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Version History + Download CTA */}
          <div className="hidden md:flex items-center gap-5">
            {APP_CONFIG.rightNavLinks.map((item) => {
              const active = location.pathname === item.href;
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`text-sm font-medium transition-colors ${
                    active ? 'text-[#5EEAD4]' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={onDownloadClick}
              className="inline-flex items-center gap-2 rounded-full bg-[#4ADE80] hover:bg-[#3ECF6E] text-[#030705] font-semibold text-sm px-4 py-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-[0_0_24px_-6px_rgba(74,222,128,0.55)]"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Download</span>
            </button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2.5">
            <button
              type="button"
              onClick={onDownloadClick}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#4ADE80] text-[#030705] font-semibold text-xs px-3.5 py-2 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="p-2 rounded-full bg-white/[0.06] border border-white/10 text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#030406]/95 backdrop-blur-2xl pt-24 px-6 pb-8 flex flex-col justify-between md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {[...APP_CONFIG.navLinks, ...APP_CONFIG.rightNavLinks].map((item, idx) => (
                <motion.button
                  key={item.label}
                  type="button"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  onClick={() => handleNavClick(item.href)}
                  className="text-left font-display text-3xl font-bold tracking-tight text-white/90 hover:text-[#4ADE80] py-3 border-b border-white/[0.06] cursor-pointer"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadClick();
                }}
                className="w-full rounded-full bg-[#4ADE80] text-[#030705] font-bold text-base py-4 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span>Download for Android</span>
              </button>
              <p className="text-center text-xs text-zinc-500">
                VIBE FLOW · Official Android Release Portal
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
