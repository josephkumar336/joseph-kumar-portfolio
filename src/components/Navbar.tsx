import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollPos = window.scrollY + 260;
      let current = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Desktop centered pill navbar matching reference aesthetic */}
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 left-1/2 z-50 hidden -translate-x-1/2 md:block no-print"
      >
        <nav
          aria-label="Primary navigation"
          className={`flex items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-300 ${
            scrolled
              ? 'border-white/15 bg-[#0c0c0e]/85 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl'
              : 'border-white/10 bg-[#0d0d10]/65 backdrop-blur-md'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#FF3B30] to-[#FF6B35] shadow-[0_0_20px_rgba(255,59,48,0.55)]"
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>
      </motion.header>

      {/* Mobile header bar */}
      <div className="fixed top-3 left-4 right-4 z-50 flex items-center justify-between md:hidden no-print">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="rounded-full border border-white/12 bg-[#0c0c0e]/85 px-3.5 py-2 font-display text-sm tracking-wider text-white backdrop-blur-xl"
        >
          JK<span className="text-[#FF3B30]">.</span>
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#0c0c0e]/85 text-white backdrop-blur-xl"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed top-16 left-4 right-4 z-50 overflow-hidden rounded-2xl border border-white/12 bg-[#0e0e11]/95 p-3 shadow-2xl backdrop-blur-2xl md:hidden no-print"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                      isActive
                        ? 'bg-gradient-to-r from-[#FF3B30] to-[#FF6B35] text-white'
                        : 'text-[#D4D4D8] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
