'use client';

import { useEffect, useRef } from 'react';
import {
  Calendar,
  Coffee,
  MapPin,
  ShoppingBag,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CAFE_CONFIG } from '@/lib/cafe-config';

interface FloatingCoffeeFabProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onOrderNow: () => void;
  onReserveTable: () => void;
}

export function FloatingCoffeeFab({
  isOpen,
  onToggle,
  onClose,
  onOrderNow,
  onReserveTable,
}: FloatingCoffeeFabProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const actions = [
    {
      id: 'fab-order',
      label: 'Order now',
      icon: ShoppingBag,
      type: 'button' as const,
      onClick: () => {
        onClose();
        onOrderNow();
      },
    },
    {
      id: 'fab-reserve',
      label: 'Reserve a table',
      icon: Calendar,
      type: 'button' as const,
      onClick: () => {
        onClose();
        onReserveTable();
      },
    },
    {
      id: 'fab-menu',
      label: 'Menu',
      icon: UtensilsCrossed,
      type: 'link' as const,
      href: '#menu',
      external: false,
    },
    {
      id: 'fab-directions',
      label: 'Directions',
      icon: MapPin,
      type: 'link' as const,
      href: CAFE_CONFIG.mapLink,
      external: true,
    },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end"
    >
      {/* Fanned-out labeled options */}
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="coffee-fab-menu"
            role="menu"
            aria-label="Quick cafe actions"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex flex-col items-end gap-2.5"
          >
            {actions.map((action, index) => {
              const Icon = action.icon;
              const sharedClass =
                'inline-flex h-11 items-center gap-2.5 rounded-full border border-[#dde8e4] bg-white pl-4 pr-3.5 text-sm font-medium text-[#1f4e4a] shadow-lg transition-colors hover:bg-[#eef5f2] whitespace-nowrap';

              return (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, y: 10, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.94 }}
                  transition={{
                    duration: 0.18,
                    delay: (actions.length - 1 - index) * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {action.type === 'button' ? (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={action.onClick}
                      className={sharedClass}
                    >
                      <span>{action.label}</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eef5f2] text-[#1f4e4a]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  ) : (
                    <a
                      href={action.href}
                      role="menuitem"
                      target={action.external ? '_blank' : undefined}
                      rel={action.external ? 'noopener noreferrer' : undefined}
                      onClick={onClose}
                      className={sharedClass}
                    >
                      <span>{action.label}</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eef5f2] text-[#1f4e4a]">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </a>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main round coffee cup button with rising steam when open */}
      <div className="relative">
        {isOpen ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-5 left-1/2 flex -translate-x-1/2 items-end gap-1.5"
          >
            <span className="steam-wisp block h-4 w-[2px] rounded-full bg-[#d98e32]" />
            <span className="steam-wisp steam-wisp-delay-1 block h-5 w-[2px] rounded-full bg-[#1f4e4a]/70" />
            <span className="steam-wisp steam-wisp-delay-2 block h-3.5 w-[2px] rounded-full bg-[#d98e32]" />
          </div>
        ) : null}

        <button
          type="button"
          onClick={onToggle}
          aria-label={isOpen ? 'Close quick actions' : 'Open quick actions'}
          aria-expanded={isOpen}
          aria-controls="coffee-fab-menu"
          className={`flex h-14 w-14 items-center justify-center rounded-full bg-[#1f4e4a] text-white shadow-xl transition-colors hover:bg-[#173d3a] ${
            isOpen ? 'ring-2 ring-[#d98e32] ring-offset-2' : ''
          }`}
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Coffee className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
