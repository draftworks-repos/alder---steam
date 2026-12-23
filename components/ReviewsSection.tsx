'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PLACEHOLDER_REVIEWS } from '@/lib/cafe-data';
import { stepSlideIndex } from '@/lib/cafe-helpers';

export function ReviewsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = PLACEHOLDER_REVIEWS.length;

  const prevIndex = stepSlideIndex(activeIndex, -1, total);
  const nextIndex = stepSlideIndex(activeIndex, 1, total);
  const current = PLACEHOLDER_REVIEWS[activeIndex];
  const prevReview = PLACEHOLDER_REVIEWS[prevIndex];
  const nextReview = PLACEHOLDER_REVIEWS[nextIndex];

  return (
    <section
      aria-label="Guest reviews"
      className="overflow-x-clip bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 md:px-8">
        <div className="mx-auto max-w-[540px] text-center">
          <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.5rem)] leading-tight text-[#1f4e4a]">
            Guest notes
          </h2>
          <p className="mt-2 text-xs text-[#526360]">
            Sample placeholder reviews · Replace with verified customer feedback
          </p>
        </div>

        {/* Reference-style peeking three-card review row */}
        <div className="relative mt-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          {/* Left peeking placeholder card (desktop) */}
          <div
            aria-hidden="true"
            className="hidden rounded-2xl border border-[#eef5f2] bg-[#eef5f2]/40 p-7 text-center opacity-55 lg:col-span-3 lg:block"
          >
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1f4e4a]/70">
              <Quote className="h-4 w-4" />
            </div>
            <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-[#526360]">
              {prevReview.quote}
            </p>
            <p className="mt-4 text-xs font-semibold text-[#1b2826]">
              {prevReview.author}
            </p>
          </div>

          {/* Center active review card */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.article
                key={current.id}
                initial={{ opacity: 0.8, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0.8, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-3xl border border-[#eef5f2] bg-white px-7 py-10 text-center shadow-[0_18px_45px_-28px_rgba(31,78,74,0.28)] sm:px-10"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#eef5f2] text-[#1f4e4a]">
                  <Quote className="h-5 w-5" aria-hidden="true" />
                </div>

                <blockquote className="mt-5 text-base leading-relaxed text-[#1b2826] sm:text-lg">
                  {current.quote}
                </blockquote>

                <div
                  className="mt-6 flex items-center justify-center gap-1 text-[#d98e32]"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-3 text-base font-semibold text-[#1f4e4a]">
                  {current.author}
                </p>
                <p className="mt-0.5 text-xs text-[#526360]">
                  {current.role} · Slide {activeIndex + 1} of {total}
                </p>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Right peeking placeholder card (desktop) */}
          <div
            aria-hidden="true"
            className="hidden rounded-2xl border border-[#eef5f2] bg-[#eef5f2]/40 p-7 text-center opacity-55 lg:col-span-3 lg:block"
          >
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1f4e4a]/70">
              <Quote className="h-4 w-4" />
            </div>
            <p className="mt-4 line-clamp-3 text-xs leading-relaxed text-[#526360]">
              {nextReview.quote}
            </p>
            <p className="mt-4 text-xs font-semibold text-[#1b2826]">
              {nextReview.author}
            </p>
          </div>
        </div>

        {/* Centered prev / next buttons echoing the reference */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setActiveIndex(prevIndex)}
            aria-label="Previous review"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#dde8e4] bg-[#eef5f2] text-[#1f4e4a] transition-colors hover:bg-[#1f4e4a] hover:text-white"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex(nextIndex)}
            aria-label="Next review"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#1f4e4a] text-white transition-colors hover:bg-[#173d3a]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
