'use client';

import { Coffee } from 'lucide-react';
import { CAFE_CONFIG } from '@/lib/cafe-config';

interface CafeFooterProps {
  onOrderNow: () => void;
  onReserveTable: () => void;
}

export function CafeFooter({ onOrderNow, onReserveTable }: CafeFooterProps) {
  return (
    <footer className="border-t border-[#eef5f2] bg-white pt-14 pb-24 sm:pb-14">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-[#1f4e4a]"
            >
              <span className="blob-chip flex h-9 w-9 items-center justify-center bg-[#eef5f2] text-[#1f4e4a]">
                <Coffee className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="font-display text-xl tracking-tight">
                {CAFE_CONFIG.name}
              </span>
            </a>

            <div className="mt-5 space-y-1.5 text-sm text-[#526360]">
              <p className="tabular-nums font-medium text-[#1b2826]">
                {CAFE_CONFIG.phoneDisplay}
              </p>
              <p>{CAFE_CONFIG.address}</p>
              <p>{CAFE_CONFIG.hours}</p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-[#1f4e4a]">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#526360]">
              <li>
                <a href="#home" className="hover:text-[#1f4e4a] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#1f4e4a] transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-[#1f4e4a] transition-colors">
                  Offers
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#1f4e4a] transition-colors">
                  Visit
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-[#1f4e4a]">
              Order & visit
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#526360]">
              <li>
                <button
                  type="button"
                  onClick={onOrderNow}
                  className="hover:text-[#1f4e4a] transition-colors"
                >
                  Order now
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onReserveTable}
                  className="hover:text-[#1f4e4a] transition-colors"
                >
                  Reserve a table
                </button>
              </li>
              <li>
                <a
                  href={CAFE_CONFIG.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#1f4e4a] transition-colors"
                >
                  Directions
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#eef5f2] pt-6 text-xs text-[#526360]">
          <p>
            © {CAFE_CONFIG.copyrightYear} {CAFE_CONFIG.name}, {CAFE_CONFIG.city}.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
