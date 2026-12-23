'use client';

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import {
  performOrderAction,
  type DesktopPhoneModalState,
} from '@/lib/order-action';
import { toggleOverlay, type ActiveOverlay } from '@/lib/cafe-helpers';
import { CafeHeader } from './CafeHeader';
import { HeroSection } from './HeroSection';
import { CoffeeMarquee } from './CoffeeMarquee';
import { AboutSection } from './AboutSection';
import { WhyUsSection } from './WhyUsSection';
import { BestSellersSection } from './BestSellersSection';
import { MenuSection } from './MenuSection';
import { ReviewsSection } from './ReviewsSection';
import { VisitBanner } from './VisitBanner';
import { CafeFooter } from './CafeFooter';
import { FloatingCoffeeFab } from './FloatingCoffeeFab';
import { PhonePopup } from './PhonePopup';

export function CafeShowcase() {
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>('none');
  const [phoneModal, setPhoneModal] = useState<DesktopPhoneModalState | null>(
    null,
  );

  const handleToggleMobileMenu = useCallback(() => {
    setActiveOverlay((prev) => toggleOverlay(prev, 'mobile-menu'));
  }, []);

  const handleToggleFab = useCallback(() => {
    setActiveOverlay((prev) => toggleOverlay(prev, 'coffee-fab'));
  }, []);

  const handleCloseOverlay = useCallback(() => {
    setActiveOverlay('none');
  }, []);

  const handleOrder = useCallback((itemName?: string) => {
    setActiveOverlay('none');
    performOrderAction({ intent: 'order', itemName }, (state) => {
      setPhoneModal(state);
    });
  }, []);

  const handleReserve = useCallback(() => {
    setActiveOverlay('none');
    performOrderAction({ intent: 'reserve' }, (state) => {
      setPhoneModal(state);
    });
  }, []);

  const handleClosePhoneModal = useCallback(() => {
    setPhoneModal(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#1b2826]">
        <CafeHeader
          isMenuOpen={activeOverlay === 'mobile-menu'}
          onToggleMenu={handleToggleMobileMenu}
          onCloseMenu={handleCloseOverlay}
          onOrderNow={() => handleOrder()}
        />

        <main>
          <HeroSection onOrderItem={handleOrder} />
          <CoffeeMarquee />
          <AboutSection />
          <WhyUsSection onOrderNow={() => handleOrder()} />
          <BestSellersSection onOrderItem={handleOrder} />
          <MenuSection onOrderItem={handleOrder} />
          <ReviewsSection />
          <VisitBanner onReserveTable={handleReserve} />
        </main>

        <CafeFooter
          onOrderNow={() => handleOrder()}
          onReserveTable={handleReserve}
        />

        <FloatingCoffeeFab
          isOpen={activeOverlay === 'coffee-fab'}
          onToggle={handleToggleFab}
          onClose={handleCloseOverlay}
          onOrderNow={() => handleOrder()}
          onReserveTable={handleReserve}
        />

        <PhonePopup modal={phoneModal} onClose={handleClosePhoneModal} />
      </div>
    </MotionConfig>
  );
}
