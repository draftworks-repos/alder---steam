'use client';

import { Clock, Coffee, Croissant } from 'lucide-react';
import { motion } from 'motion/react';
import { CAFE_CONFIG } from '@/lib/cafe-config';
import { WHY_US_PILLARS, type WhyUsPillar } from '@/lib/cafe-data';

interface WhyUsSectionProps {
  onOrderNow: () => void;
}

function PillarIcon({ name }: { name: WhyUsPillar['iconName'] }) {
  switch (name) {
    case 'coffee':
      return <Coffee className="h-6 w-6 text-[#1f4e4a]" aria-hidden="true" />;
    case 'croissant':
      return <Croissant className="h-6 w-6 text-[#1f4e4a]" aria-hidden="true" />;
    case 'clock':
      return <Clock className="h-6 w-6 text-[#1f4e4a]" aria-hidden="true" />;
  }
}

export function WhyUsSection({ onOrderNow }: WhyUsSectionProps) {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 md:px-8">
        <div className="mx-auto max-w-[560px] text-center">
          <h2 className="font-display text-[clamp(2rem,3.5vw,2.65rem)] leading-tight text-[#1f4e4a]">
            Why {CAFE_CONFIG.name}?
          </h2>
        </div>

        {/* Three soft pale-mint organic shapes, middle one sitting lower */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 md:grid-cols-3 md:gap-7 lg:gap-10">
          {WHY_US_PILLARS.map((pillar, index) => {
            const isMiddle = index === 1;
            return (
              <motion.article
                key={pillar.id}
                initial={{ opacity: 0.9, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`blob-pillar flex flex-col items-center bg-[#eef5f2] px-8 py-11 text-center shadow-[0_10px_30px_-20px_rgba(31,78,74,0.28)] ${
                  isMiddle ? 'md:mt-12' : ''
                }`}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
                  <PillarIcon name={pillar.iconName} />
                </div>

                <h3 className="mt-6 text-lg font-semibold text-[#d98e32]">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-[26ch] text-sm leading-relaxed text-[#526360]">
                  {pillar.description}
                </p>

                <div className="mt-5">
                  {pillar.actionTarget === 'order' ? (
                    <button
                      type="button"
                      onClick={onOrderNow}
                      className="text-sm font-medium text-[#1f4e4a] underline decoration-[#d98e32] underline-offset-4 transition-colors hover:text-[#d98e32]"
                    >
                      {pillar.actionLabel}
                    </button>
                  ) : (
                    <a
                      href={pillar.actionTarget === 'menu' ? '#menu' : '#visit'}
                      className="text-sm font-medium text-[#1f4e4a] underline decoration-[#d98e32] underline-offset-4 transition-colors hover:text-[#d98e32]"
                    >
                      {pillar.actionLabel}
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
