'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { BEST_SELLERS } from '@/lib/cafe-data';

interface BestSellersSectionProps {
  onOrderItem: (itemName: string) => void;
}

const BLOB_CLASSES = ['blob-product-a', 'blob-product-b', 'blob-product-c'];

export function BestSellersSection({ onOrderItem }: BestSellersSectionProps) {
  return (
    <section id="offers" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 md:px-8">
        <div className="mx-auto max-w-[580px] text-center">
          <h2 className="font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-tight text-[#1f4e4a]">
            Enjoy our best sellers
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#526360]">
            Morning pours, golden pastry layers, and sunlit plates guests come
            back for every day.
          </p>
        </div>

        {/* Staggered 3-column grid mirroring the reference editorial rhythm */}
        <div className="mt-14 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {BEST_SELLERS.map((item, index) => {
            const isMiddleCol = index % 3 === 1;
            const blobClass = BLOB_CLASSES[index % BLOB_CLASSES.length];

            const imageBlock = (
              <div className="relative mx-auto w-full max-w-[260px]">
                {/* Thin caramel organic offset border */}
                <div
                  aria-hidden="true"
                  className={`${blobClass} absolute -inset-2 rotate-3 border border-[#d98e32]/65`}
                />
                <div
                  className={`${blobClass} relative aspect-square w-full overflow-hidden bg-[#eef5f2] shadow-sm`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 260px, (max-width: 1024px) 240px, 260px"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: item.objectPosition ?? '50% 50%' }}
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Price circle floating over the edge like the reference */}
                <div className="absolute -right-2 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border border-[#eef5f2] bg-white shadow-md">
                  <span className="text-base font-bold tabular-nums text-[#1f4e4a]">
                    {item.price}
                  </span>
                </div>
              </div>
            );

            const copyBlock = (
              <div
                className={`relative mx-auto w-full max-w-[295px] ${
                  isMiddleCol ? 'mb-7 text-left' : 'mt-7 text-left'
                }`}
              >
                <h3 className="font-display text-xl leading-snug text-[#1f4e4a]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526360]">
                  {item.description}
                </p>
                <div className="mt-3.5">
                  <button
                    type="button"
                    onClick={() => onOrderItem(item.name)}
                    className="inline-flex h-9 items-center justify-center rounded-md border border-[#1f4e4a] bg-white px-4 text-xs font-medium text-[#1f4e4a] transition-colors hover:bg-[#1f4e4a] hover:text-white whitespace-nowrap"
                  >
                    Order
                  </button>
                </div>
              </div>
            );

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0.9, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.4,
                  delay: (index % 3) * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col items-center ${
                  isMiddleCol ? 'lg:pt-10' : ''
                }`}
              >
                {isMiddleCol ? (
                  <>
                    <div className="hidden lg:block">{copyBlock}</div>
                    {imageBlock}
                    <div className="lg:hidden">{copyBlock}</div>
                  </>
                ) : (
                  <>
                    {imageBlock}
                    {copyBlock}
                  </>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
