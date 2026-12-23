import { MARQUEE_ITEMS } from '@/lib/cafe-data';

export function CoffeeMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Featured drinks, bakery, and food"
      className="marquee-container overflow-hidden border-y border-[#dde8e4] bg-[#eef5f2] py-3"
    >
      <div className="marquee-track flex items-center gap-8 px-4">
        {repeated.map((label, index) => (
          <div
            key={`${label}-${index}`}
            aria-hidden={index >= MARQUEE_ITEMS.length}
            className="flex shrink-0 items-center gap-8"
          >
            <span className="font-display text-sm tracking-wide text-[#1f4e4a] sm:text-base whitespace-nowrap">
              {label}
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#d98e32]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
