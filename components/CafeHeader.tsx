'use client';

import { useEffect, useRef } from 'react';
import { Coffee, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CAFE_CONFIG } from '@/lib/cafe-config';

interface CafeHeaderProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
  onOrderNow: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#offers', label: 'Offers' },
  { href: '#visit', label: 'Visit' },
];

export function CafeHeader({
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
  onOrderNow,
}: CafeHeaderProps) {
  const menuContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        onCloseMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseMenu();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen, onCloseMenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#eef5f2] bg-white/95 backdrop-blur-sm">
      <div
        ref={menuContainerRef}
        className="relative mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6 md:px-8"
      >
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 text-[#1f4e4a] whitespace-nowrap"
          onClick={() => {
            if (isMenuOpen) onCloseMenu();
          }}
        >
          <span className="blob-chip flex h-9 w-9 items-center justify-center bg-[#eef5f2] text-[#1f4e4a]">
            <Coffee className="h-[18px] w-[18px]" aria-hidden="true" />
          </span>
          <span className="font-display text-xl tracking-tight">
            {CAFE_CONFIG.name}
          </span>
        </a>

        {/* Zone 2: Desktop single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#526360] transition-colors hover:text-[#1f4e4a] underline-offset-4 hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action on desktop / floating menu toggle on mobile */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onOrderNow}
            className="hidden md:inline-flex items-center justify-center rounded-md bg-[#1f4e4a] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#173d3a] whitespace-nowrap shrink-0"
          >
            Order now
          </button>

          <button
            type="button"
            onClick={onToggleMenu}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-floating-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#1f4e4a] transition-colors hover:bg-[#eef5f2] md:hidden"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Small floating mobile panel just below header (~220px wide, no backdrop) */}
        <AnimatePresence>
          {isMenuOpen ? (
            <motion.nav
              id="mobile-floating-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-4 top-[calc(100%+8px)] z-50 w-[220px] rounded-2xl border border-[#cfded8] bg-white p-3 shadow-[0_16px_38px_-14px_rgba(31,78,74,0.28)] sm:right-6 md:hidden"
            >
              <div className="flex flex-col">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={onCloseMenu}
                    className="flex h-11 items-center rounded-lg px-3 text-sm font-medium text-[#1b2826] transition-colors hover:bg-[#eef5f2] hover:text-[#1f4e4a]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-2 border-t border-[#eef5f2] pt-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onCloseMenu();
                    onOrderNow();
                  }}
                  className="flex h-11 w-full items-center justify-center rounded-md bg-[#1f4e4a] px-4 text-sm font-medium text-white transition-colors hover:bg-[#173d3a] whitespace-nowrap"
                >
                  Order now
                </button>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
