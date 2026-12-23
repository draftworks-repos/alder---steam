'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from '@/lib/cafe-data';
import { filterMenuByCategory } from '@/lib/cafe-helpers';

interface MenuSectionProps {
  onOrderItem: (itemName: string) => void;
}

export function MenuSection({ onOrderItem }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('coffee');
  const visibleItems = filterMenuByCategory(MENU_ITEMS, activeCategory);

  return (
    <section
      id="menu"
      className="bg-[#eef5f2]/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:px-8">
        <div className="mx-auto max-w-[580px] text-center">
          <p className="text-sm font-medium text-[#d98e32]">Served all day</p>
          <h2 className="font-display mt-2 text-[clamp(2rem,3.6vw,2.75rem)] leading-tight text-[#1f4e4a]">
            Our menu
          </h2>
        </div>

        {/* Category tabs — scrollable cleanly on narrow mobile, centered on desktop */}
        <div className="mt-8 flex justify-start overflow-x-auto pb-2 sm:justify-center">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex min-w-max items-center gap-1 rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-[#dde8e4]"
          >
            {MENU_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  id={`tab-${category.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${category.id}`}
                  onClick={() => setActiveCategory(category.id)}
                  className={`h-10 rounded-lg px-4 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#1f4e4a] text-white shadow-sm'
                      : 'text-[#526360] hover:bg-[#eef5f2] hover:text-[#1f4e4a]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu item grid */}
        <div
          id={`panel-${activeCategory}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCategory}`}
          className="mt-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0.85, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0.85, y: -4 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {visibleItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_-16px_rgba(31,78,74,0.22)] ring-1 ring-[#eef5f2]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eef5f2]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: item.objectPosition ?? '50% 50%' }}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold leading-snug text-[#1b2826]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 text-sm font-bold tabular-nums text-[#1f4e4a]">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#526360]">
                      {item.description}
                    </p>
                    <div className="mt-4 pt-2">
                      <button
                        type="button"
                        onClick={() => onOrderItem(item.name)}
                        className="inline-flex h-10 w-full items-center justify-center rounded-md border border-[#1f4e4a] bg-white px-4 text-sm font-medium text-[#1f4e4a] transition-colors hover:bg-[#1f4e4a] hover:text-white whitespace-nowrap"
                      >
                        Order
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
