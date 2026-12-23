import { CAFE_CONFIG } from './cafe-config';

export type OrderIntent = 'order' | 'reserve';

export interface OrderActionRequest {
  intent: OrderIntent;
  itemName?: string;
}

export interface DesktopPhoneModalState {
  isOpen: boolean;
  intent: OrderIntent;
  title: string;
  subtitle: string;
  phoneDisplay: string;
  telHref: string;
}

export function buildTelHref(phoneRaw: string): string {
  const cleaned = phoneRaw.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

/**
 * Determines whether clicking an order or reserve button should display
 * the small desktop phone popup instead of launching tel: directly.
 */
export function shouldShowDesktopPhonePopup(
  userAgent: string,
  hasCoarsePointer: boolean,
  viewportWidth: number,
): boolean {
  const isMobileUa = /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(userAgent);
  if (isMobileUa) return false;
  if (hasCoarsePointer && viewportWidth < 768) return false;
  return true;
}

/**
 * SINGLE ENTRY POINT for all "Order now", "Order", and "Reserve a table" buttons.
 *
 * To switch from phone calling to online ordering later, replace the logic inside
 * this function (for example: redirecting to your ordering URL or opening your
 * ordering link) without editing any UI components.
 */
export function performOrderAction(
  request: OrderActionRequest,
  onShowDesktopPopup: (state: DesktopPhoneModalState) => void,
): void {
  const telHref = buildTelHref(CAFE_CONFIG.phoneRaw);
  const title =
    request.intent === 'reserve'
      ? 'Reserve a table'
      : request.itemName
        ? `Order ${request.itemName}`
        : 'Order now';

  const subtitle =
    request.intent === 'reserve'
      ? `${CAFE_CONFIG.name} · ${CAFE_CONFIG.hours}`
      : `${CAFE_CONFIG.name} · ${CAFE_CONFIG.address}`;

  const isBrowser = typeof window !== 'undefined';
  const isDesktop =
    isBrowser &&
    shouldShowDesktopPhonePopup(
      window.navigator.userAgent || '',
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(pointer: coarse)').matches
        : false,
      window.innerWidth,
    );

  if (isDesktop) {
    onShowDesktopPopup({
      isOpen: true,
      intent: request.intent,
      title,
      subtitle,
      phoneDisplay: CAFE_CONFIG.phoneDisplay,
      telHref,
    });
    return;
  }

  if (isBrowser) {
    window.location.href = telHref;
  }
}
