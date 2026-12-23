'use client';

import Image from 'next/image';
import { Clock, MapPin } from 'lucide-react';
import { CAFE_CONFIG } from '@/lib/cafe-config';

interface VisitBannerProps {
  onReserveTable: () => void;
}

export function VisitBanner({ onReserveTable }: VisitBannerProps) {
  return (
    <section id="visit" className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 md:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#4a2c1d] px-6 py-14 text-center text-white shadow-lg sm:px-12 sm:py-20">
          {/* Background cafe interior with deep coffee-brown scrim */}
          <Image
            src="/images/visit-cafe-interior.webp"
            alt={`Warm interior seating at ${CAFE_CONFIG.name} in ${CAFE_CONFIG.city}`}
            fill
            sizes="(max-width: 1140px) 100vw, 1140px"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#4a2c1d]/85 via-[#4a2c1d]/88 to-[#382014]/94"
          />

          <div className="relative z-10 mx-auto max-w-[640px]">
            <h2 className="font-display text-[clamp(1.9rem,3.6vw,2.75rem)] leading-tight text-white">
              Visit {CAFE_CONFIG.name}
            </h2>
            <p className="mt-3 text-base text-[#f7ead7]">
              Stop in for a morning pour, an unhurried lunch, or an afternoon
              pastry by the window.
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-2 text-sm text-white/95 sm:flex-row sm:gap-6">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#d98e32]" aria-hidden="true" />
                {CAFE_CONFIG.hours}
              </span>
              <span className="hidden text-white/40 sm:inline" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#d98e32]" aria-hidden="true" />
                {CAFE_CONFIG.address}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={onReserveTable}
                className="inline-flex h-11 items-center justify-center rounded-md bg-[#d98e32] px-7 text-sm font-semibold text-[#1b2826] transition-colors hover:bg-[#f7ead7] whitespace-nowrap shrink-0"
              >
                Reserve a table
              </button>
              <a
                href={CAFE_CONFIG.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-md border border-white/75 bg-transparent px-7 text-sm font-medium text-white transition-colors hover:bg-white hover:text-[#4a2c1d] whitespace-nowrap shrink-0"
              >
                Directions
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
