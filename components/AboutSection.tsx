'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { CAFE_CONFIG } from '@/lib/cafe-config';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1140px] grid-cols-1 items-center gap-10 px-4 sm:px-6 md:grid-cols-12 md:gap-12 md:px-8">
        {/* Organic masked barista photo echoing the reference About visual */}
        <motion.div
          initial={{ opacity: 0.9, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[400px] md:col-span-6 md:max-w-[440px]"
        >
          <div
            aria-hidden="true"
            className="blob-about absolute -inset-3 -rotate-6 bg-[#d98e32]/20"
          />
          <div
            aria-hidden="true"
            className="blob-about absolute -inset-2 translate-x-2 rotate-3 border border-[#4a2c1d]/30"
          />
          <div className="blob-about relative aspect-[4/3] w-full overflow-hidden bg-[#eef5f2] shadow-sm">
            <Image
              src="/images/about-latte-pour.webp"
              alt="Barista pouring silky steamed milk latte art into a ceramic cup"
              fill
              sizes="(max-width: 768px) 100vw, 440px"
              referrerPolicy="no-referrer"
              style={{ objectPosition: '50% 45%' }}
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Short story */}
        <motion.div
          initial={{ opacity: 0.9, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.42, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-6"
        >
          <p className="text-sm font-medium text-[#d98e32]">Our story</p>
          <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.12] text-[#1f4e4a]">
            Enjoy the pure pour
          </h2>
          <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-[#526360]">
            At {CAFE_CONFIG.name}, every morning starts before sunrise with
            cultured butter pastry dough, single-origin roasts, and seasonal
            produce from growers around {CAFE_CONFIG.city}. Drop in for a quiet
            espresso by the window or pick up something warm for the table.
          </p>
          <div className="mt-7">
            <a
              href="#visit"
              className="inline-flex h-11 items-center justify-center rounded-md border border-[#1f4e4a] bg-white px-6 text-sm font-medium text-[#1f4e4a] transition-colors hover:bg-[#eef5f2] whitespace-nowrap"
            >
              Visit us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
