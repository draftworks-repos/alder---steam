'use client';

import Image from 'next/image';
import { Plus, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { CAFE_CONFIG } from '@/lib/cafe-config';
import { HERO_FEATURED_ITEMS, HERO_MAIN_ITEM } from '@/lib/cafe-data';

interface HeroSectionProps {
  onOrderItem: (itemName?: string) => void;
}

export function HeroSection({ onOrderItem }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-x-clip bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-10 px-4 sm:px-6 md:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left copy + actions + two featured mini items */}
        <motion.div
          initial={{ opacity: 0.92, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <p className="text-sm font-medium text-[#d98e32]">
            {CAFE_CONFIG.city} · {CAFE_CONFIG.hoursShort}
          </p>
          <h1 className="font-display mt-3 text-[clamp(2.5rem,5vw,4rem)] leading-[1.08] text-[#1f4e4a]">
            Taste the slow morning
          </h1>
          <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-[#526360] sm:text-lg">
            {CAFE_CONFIG.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOrderItem()}
              className="inline-flex h-11 items-center justify-center rounded-md bg-[#1f4e4a] px-7 text-sm font-medium text-white transition-colors hover:bg-[#173d3a] whitespace-nowrap shrink-0"
            >
              Order now
            </button>
            <a
              href="#menu"
              className="inline-flex h-11 items-center justify-center rounded-md border border-[#1f4e4a] bg-white px-7 text-sm font-medium text-[#1f4e4a] transition-colors hover:bg-[#eef5f2] whitespace-nowrap shrink-0"
            >
              Menu
            </a>
          </div>

          {/* Two small featured items matching the reference hero footer row */}
          <div className="mt-7 flex flex-wrap items-center gap-4 sm:mt-10 sm:gap-8">
            {HERO_FEATURED_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0.96, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.34,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-center gap-3"
              >
                <div className="relative h-20 w-20 shrink-0">
                  <div className="blob-chip relative h-full w-full overflow-hidden bg-[#eef5f2] ring-1 ring-[#dde8e4]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      loading="eager"
                      sizes="80px"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: item.objectPosition }}
                      className="object-cover"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onOrderItem(item.name)}
                    aria-label={`Order ${item.name}`}
                    className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#1f4e4a] text-white shadow-sm transition-colors hover:bg-[#d98e32]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1b2826]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-sm font-medium tabular-nums text-[#526360]">
                    {item.price}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right organic-masked food showcase with floating card */}
        <motion.div
          initial={{ opacity: 0.92, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[520px] lg:col-span-7 lg:ml-auto lg:mr-0 lg:max-w-[590px]"
        >
          {/* Decorative soft offset organic backplate & caramel rim */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="blob-hero absolute -inset-2.5 translate-x-2 translate-y-2 bg-[#eef5f2] sm:-inset-4"
            />
            <div
              aria-hidden="true"
              className="blob-hero absolute -inset-1.5 -rotate-3 border-2 border-[#d98e32]/70 sm:-inset-2"
            />

            <div className="blob-hero relative aspect-[5/4] w-full overflow-hidden bg-[#eef5f2] shadow-md sm:aspect-[6/5]">
              <Image
                src={HERO_MAIN_ITEM.image}
                alt={HERO_MAIN_ITEM.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 590px"
                referrerPolicy="no-referrer"
                style={{ objectPosition: HERO_MAIN_ITEM.objectPosition }}
                className="object-cover"
              />
            </div>
          </div>

          {/* Floating dish name & price card: clean stacked card on mobile, overlapping top-right on sm+ */}
          <div className="relative z-10 mx-3 -mt-6 rounded-2xl border border-[#e3ece8] bg-white px-4 py-3.5 shadow-lg sm:absolute sm:right-4 sm:top-6 sm:mx-0 sm:mt-0 sm:w-[232px]">
            <p className="text-sm font-semibold leading-snug text-[#1b2826]">
              {HERO_MAIN_ITEM.name}
            </p>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#526360]">
              <span className="flex items-center gap-0.5 text-[#d98e32]" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-3 w-3 fill-current" />
                ))}
              </span>
              <span className="tabular-nums">{HERO_MAIN_ITEM.ratingLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">Chef pick</span>
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <span className="text-lg font-bold tabular-nums text-[#1f4e4a]">
                {HERO_MAIN_ITEM.price}
              </span>
              <button
                type="button"
                onClick={() => onOrderItem(HERO_MAIN_ITEM.name)}
                aria-label={`Order ${HERO_MAIN_ITEM.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#d98e32] text-white transition-colors hover:bg-[#1f4e4a]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
