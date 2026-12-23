export type MenuCategoryId =
  | 'coffee'
  | 'cold-drinks'
  | 'bakery'
  | 'food'
  | 'desserts';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface CafeItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: MenuCategoryId;
  image: string;
  alt: string;
  objectPosition?: string;
  featuredOrder?: number;
}

export interface WhyUsPillar {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  actionTarget: 'order' | 'menu' | 'visit';
  iconName: 'coffee' | 'croissant' | 'clock';
}

export interface ReviewPlaceholder {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  isPlaceholder: true;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'coffee', label: 'Coffee' },
  { id: 'cold-drinks', label: 'Cold drinks' },
  { id: 'bakery', label: 'Bakery' },
  { id: 'food', label: 'Food' },
  { id: 'desserts', label: 'Desserts' },
];

export const HERO_MAIN_ITEM = {
  id: 'hero-avocado-halloumi',
  name: 'Avocado & Halloumi Toast',
  meta: 'Sourdough · Poached eggs',
  price: '$12.50',
  ratingLabel: '4.9',
  image: '/images/hero-tartine.webp',
  alt: 'Toasted sourdough topped with smashed avocado, seared halloumi, two poached eggs, and fresh chili curls',
  objectPosition: '50% 62%',
};

export const HERO_FEATURED_ITEMS = [
  {
    id: 'feat-croissant',
    name: 'Butter Croissant',
    price: '$4.50',
    image: '/images/featured-croissant.webp',
    alt: 'Flaky golden butter croissant served on a matte cream ceramic plate',
    objectPosition: '50% 50%',
  },
  {
    id: 'feat-cardamom-bun',
    name: 'Cardamom Spice Bun',
    price: '$4.75',
    image: '/images/featured-cardamom-bun.webp',
    alt: 'Warm glazed cardamom spice bun with cinnamon sticks and star anise',
    objectPosition: '50% 52%',
  },
];

export const MARQUEE_ITEMS: string[] = [
  'Honey Oat Latte',
  'Butter Croissant',
  'Single-Origin Pour Over',
  'Iced Matcha Latte',
  'Avocado & Halloumi Toast',
  'Pain au Chocolat',
  'Smoked Salmon Bagel',
  'Basque Burnt Cheesecake',
  'Cardamom Spice Bun',
  'Classic Tiramisu',
];

export const WHY_US_PILLARS: WhyUsPillar[] = [
  {
    id: 'pillar-roast',
    title: 'Small-batch coffee',
    description:
      'Seasonal beans roasted weekly and pulled to order for balanced sweetness and clean aroma.',
    actionLabel: 'Explore coffee',
    actionTarget: 'menu',
    iconName: 'coffee',
  },
  {
    id: 'pillar-bake',
    title: 'Baked every morning',
    description:
      'Hand-laminated croissants, spiced buns, and rustic sourdough loaves pulled fresh from the oven at dawn.',
    actionLabel: 'Order now',
    actionTarget: 'order',
    iconName: 'croissant',
  },
  {
    id: 'pillar-space',
    title: 'Easy neighborhood stop',
    description:
      'Bright tables, warm timber counters, and quick pickup right in the heart of Portland.',
    actionLabel: 'See hours',
    actionTarget: 'visit',
    iconName: 'clock',
  },
];

export const BEST_SELLERS: CafeItem[] = [
  {
    id: 'bs-honey-oat-latte',
    name: 'Honey Oat Latte',
    description:
      'Velvety espresso folded with steamed oat milk and raw Pacific Northwest wildflower honey.',
    price: '$5.50',
    category: 'coffee',
    image: '/images/menu-honey-oat-latte.webp',
    alt: 'Honey oat latte with rosette latte art in a white ceramic cup on a sunlit wooden table',
    objectPosition: '50% 62%',
  },
  {
    id: 'bs-butter-croissant',
    name: 'Butter Croissant',
    description:
      'Three-day laminated dough baked deep golden with crisp honeycomb layers and cultured butter.',
    price: '$4.50',
    category: 'bakery',
    image: '/images/menu-butter-croissant.webp',
    alt: 'Freshly baked golden butter croissant on a white plate beside cutlery and morning coffee',
    objectPosition: '50% 58%',
  },
  {
    id: 'bs-iced-matcha',
    name: 'Iced Matcha Latte',
    description:
      'Ceremonial-grade green tea whisked smooth and layered over chilled organic milk and clear ice.',
    price: '$6.25',
    category: 'cold-drinks',
    image: '/images/menu-iced-matcha.webp',
    alt: 'Layered iced matcha latte in a clear glass showing emerald green tea over cold milk',
    objectPosition: '50% 55%',
  },
  {
    id: 'bs-salmon-bagel',
    name: 'Smoked Salmon Bagel',
    description:
      'Cold-smoked salmon over whipped dill cream cheese, shaved red onion, cucumber, and fresh lemon.',
    price: '$11.50',
    category: 'food',
    image: '/images/menu-salmon-bagel.webp',
    alt: 'Two open-faced smoked salmon bagels with pickled red onion, cucumber slices, and lemon wedges',
    objectPosition: '50% 50%',
  },
  {
    id: 'bs-basque-cheesecake',
    name: 'Basque Burnt Cheesecake',
    description:
      'Deeply caramelized crust giving way to a silky, lightly tangy custard center served slightly cool.',
    price: '$7.50',
    category: 'desserts',
    image: '/images/menu-basque-cheesecake.webp',
    alt: 'Slice of Basque burnt cheesecake with caramelized dark top and creamy interior on a white plate',
    objectPosition: '50% 55%',
  },
  {
    id: 'bs-iced-caramel-latte',
    name: 'Iced Caramel Latte',
    description:
      'Chilled double shot poured over house salted caramel and cold milk with a slow ribbon swirl.',
    price: '$5.75',
    category: 'cold-drinks',
    image: '/images/menu-iced-caramel-latte.webp',
    alt: 'Tall glass of iced caramel latte with swirling espresso and milk over ice',
    objectPosition: '50% 50%',
  },
];

export const MENU_ITEMS: CafeItem[] = [
  // Coffee
  {
    id: 'coffee-double-espresso',
    name: 'Double Espresso',
    description: 'Rich crema with dark cocoa, toasted hazelnut, and bright citrus finish.',
    price: '$3.75',
    category: 'coffee',
    image: '/images/menu-double-espresso.webp',
    alt: 'Overhead view of a double espresso cup with golden crema surrounded by roasted coffee beans',
    objectPosition: '50% 50%',
  },
  {
    id: 'coffee-flat-white',
    name: 'Flat White',
    description: 'Ristretto double shot crowned with glossy, tightly textured microfoam.',
    price: '$4.95',
    category: 'coffee',
    image: '/images/menu-flat-white.webp',
    alt: 'Barista pouring silky microfoam leaf latte art into a flat white cup',
    objectPosition: '50% 50%',
  },
  {
    id: 'coffee-honey-oat-latte',
    name: 'Honey Oat Latte',
    description: 'Steamed oat milk, house espresso, and local wildflower honey.',
    price: '$5.50',
    category: 'coffee',
    image: '/images/menu-honey-oat-latte.webp',
    alt: 'Honey oat latte with rosette foam art on a sunlit cafe table',
    objectPosition: '50% 62%',
  },
  {
    id: 'coffee-pour-over',
    name: 'House Pour Over',
    description: 'Hand-brewed seasonal filter lot with floral jasmine and stone fruit notes.',
    price: '$5.25',
    category: 'coffee',
    image: '/images/menu-pour-over.webp',
    alt: 'Amber pour-over filter coffee streaming from a glass carafe into a ceramic mug',
    objectPosition: '50% 50%',
  },

  // Cold drinks
  {
    id: 'cold-iced-matcha',
    name: 'Iced Matcha Latte',
    description: 'Stone-ground ceremonial matcha layered over cold milk and ice.',
    price: '$6.25',
    category: 'cold-drinks',
    image: '/images/menu-iced-matcha.webp',
    alt: 'Vibrant iced matcha latte layered over chilled milk in a clear glass',
    objectPosition: '50% 55%',
  },
  {
    id: 'cold-iced-caramel',
    name: 'Iced Caramel Latte',
    description: 'Double espresso, house salted caramel, and cold swirled milk over ice.',
    price: '$5.75',
    category: 'cold-drinks',
    image: '/images/menu-iced-caramel-latte.webp',
    alt: 'Iced caramel latte swirling in a tall glass on a wooden cafe counter',
    objectPosition: '50% 50%',
  },
  {
    id: 'cold-matcha-cloud',
    name: 'Cream Matcha Cooler',
    description: 'Whipped vanilla milk topped with smooth iced matcha over clear cubes.',
    price: '$6.50',
    category: 'cold-drinks',
    image: '/images/menu-matcha-cloud.webp',
    alt: 'Frosted cream matcha cooler layered in a clear glass',
    objectPosition: '50% 45%',
  },
  {
    id: 'cold-hibiscus-tea',
    name: 'Spiced Hibiscus Infusion',
    description: 'Ruby hibiscus petals steeped with dried orange peel and warm cinnamon.',
    price: '$4.75',
    category: 'cold-drinks',
    image: '/images/menu-hibiscus-tea.webp',
    alt: 'Clear glass mug of ruby red spiced hibiscus tea beside dried citrus and cinnamon sticks',
    objectPosition: '50% 50%',
  },

  // Bakery
  {
    id: 'bakery-croissant',
    name: 'Butter Croissant',
    description: 'Crisp, airy laminated pastry crafted with cultured sweet-cream butter.',
    price: '$4.50',
    category: 'bakery',
    image: '/images/menu-butter-croissant.webp',
    alt: 'Golden butter croissant on a white cafe plate with cutlery',
    objectPosition: '50% 58%',
  },
  {
    id: 'bakery-pain-chocolat',
    name: 'Pain au Chocolat',
    description: 'Golden flaky pastry folded around two batons of bittersweet dark chocolate.',
    price: '$5.00',
    category: 'bakery',
    image: '/images/menu-pain-au-chocolat.webp',
    alt: 'Broken flaky pain au chocolat showing dark melted chocolate inside',
    objectPosition: '50% 50%',
  },
  {
    id: 'bakery-cardamom-bun',
    name: 'Cardamom Spice Bun',
    description: 'Soft brioche knot brushed with sugar glaze, cracked cardamom, and cinnamon.',
    price: '$4.75',
    category: 'bakery',
    image: '/images/menu-cardamom-bun.webp',
    alt: 'Glazed cardamom spice bun plated with cinnamon sticks and star anise',
    objectPosition: '50% 52%',
  },
  {
    id: 'bakery-blueberry-muffin',
    name: 'Blueberry Crumb Muffin',
    description: 'Tender buttermilk batter studded with wild blueberries and oat streusel.',
    price: '$4.25',
    category: 'bakery',
    image: '/images/menu-blueberry-muffin.webp',
    alt: 'Freshly baked blueberry muffins topped with golden crumb streusel',
    objectPosition: '50% 50%',
  },

  // Food
  {
    id: 'food-avocado-halloumi',
    name: 'Avocado & Halloumi Toast',
    description: 'Country sourdough, smashed avocado, seared halloumi, and two poached eggs.',
    price: '$12.50',
    category: 'food',
    image: '/images/menu-avocado-halloumi.webp',
    alt: 'Avocado sourdough toast topped with seared halloumi and poached eggs',
    objectPosition: '50% 62%',
  },
  {
    id: 'food-sourdough-avo-egg',
    name: 'Sourdough Egg Tartine',
    description: 'Thick hearth-baked toast with herbed avocado, soft poached eggs, and sea salt.',
    price: '$11.00',
    category: 'food',
    image: '/images/menu-sourdough-avo-egg.webp',
    alt: 'Thick sourdough toast layered with green avocado and two soft poached eggs',
    objectPosition: '50% 58%',
  },
  {
    id: 'food-salmon-bagel',
    name: 'Smoked Salmon Bagel',
    description: 'Cold-smoked salmon, dill cream cheese, crisp cucumber, pickled onion, and lemon.',
    price: '$11.50',
    category: 'food',
    image: '/images/menu-salmon-bagel.webp',
    alt: 'Open-faced smoked salmon bagels with red onion, cucumber, and lemon',
    objectPosition: '50% 50%',
  },
  {
    id: 'food-grain-bowl',
    name: 'Roasted Tofu Grain Bowl',
    description: 'Crispy marinated tofu, edamame, avocado, shaved greens, and toasted sesame dressing.',
    price: '$13.50',
    category: 'food',
    image: '/images/menu-grain-bowl.webp',
    alt: 'Ceramic bowl with roasted tofu, avocado slices, edamame, greens, and sesame dressing',
    objectPosition: '50% 52%',
  },

  // Desserts
  {
    id: 'dessert-basque-cheesecake',
    name: 'Basque Burnt Cheesecake',
    description: 'Caramelized blistered top over a creamy, lightly vanilla-scented custard slice.',
    price: '$7.50',
    category: 'desserts',
    image: '/images/menu-basque-cheesecake.webp',
    alt: 'Creamy slice of Basque burnt cheesecake with caramelized dark top',
    objectPosition: '50% 55%',
  },
  {
    id: 'dessert-tiramisu',
    name: 'Classic Tiramisu',
    description: 'Espresso-soaked ladyfingers layered with airy mascarpone and bitter cocoa.',
    price: '$7.95',
    category: 'desserts',
    image: '/images/menu-tiramisu.webp',
    alt: 'Slice of cocoa-dusted classic tiramisu served on a matte stoneware plate',
    objectPosition: '50% 50%',
  },
  {
    id: 'dessert-citrus-tart',
    name: 'Citrus Berry Tart',
    description: 'Crisp shortcrust shell filled with bright lemon curd, fresh berries, and toasted nuts.',
    price: '$6.95',
    category: 'desserts',
    image: '/images/menu-citrus-berry-tart.webp',
    alt: 'Bright yellow lemon curd tart garnished with fresh berries and toasted nuts',
    objectPosition: '50% 50%',
  },
  {
    id: 'dessert-dark-brownie',
    name: 'Dark Chocolate Brownie',
    description: 'Fudgy 70% dark chocolate square with a crackled top and flaky sea salt.',
    price: '$4.75',
    category: 'desserts',
    image: '/images/menu-dark-brownie.webp',
    alt: 'Stacked squares of rich dark chocolate brownie on a ceramic saucer',
    objectPosition: '50% 50%',
  },
];

export const PLACEHOLDER_REVIEWS: ReviewPlaceholder[] = [
  {
    id: 'rev-1',
    quote:
      '[Placeholder review — replace with a real guest quote highlighting your morning coffee, favorite pastry, and atmosphere.]',
    author: 'Sample Guest One',
    role: 'Placeholder review',
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 'rev-2',
    quote:
      '[Placeholder review — replace with a customer note about your seasonal food plates, attentive staff, or weekend brunch stop.]',
    author: 'Sample Guest Two',
    role: 'Placeholder review',
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: 'rev-3',
    quote:
      '[Placeholder review — replace with feedback from a regular mentioning iced drinks, desserts, or takeaway speed.]',
    author: 'Sample Guest Three',
    role: 'Placeholder review',
    rating: 5,
    isPlaceholder: true,
  },
];
