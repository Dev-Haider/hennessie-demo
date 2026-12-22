export type ProductCategory =
  | 'Custom Gifts'
  | 'Wreaths'
  | 'Candles & Scents'
  | 'Wood Signs & Decor'
  | 'Crochet & Accessories'
  | 'Gift Cards';

export type FilterCategory = 'All' | ProductCategory;

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  soldOut?: boolean;
}

export interface ProductVideo {
  label: string;
  mp4: string;
  poster: string;
}

export interface Product {
  id: string;
  name: string;
  priceLabel: string;
  basePrice: number;
  category: ProductCategory;
  badge?: string;
  soldOut?: boolean;
  materialHighlight: string;
  dimensions: string;
  materials: string;
  studioBlend?: boolean;
  description: string;
  features: string[];
  perfectFor: string[];
  sizeDetail: string;
  handmadeCare: string;
  variants: ProductVariant[];
  videos?: ProductVideo[];
  mainImage: string;
  isCustom?: boolean;
  customOptionName?: string;
}

export interface CategoryCard {
  id: string;
  title: string;
  subtitle: string;
  itemCountLabel: string;
  filterTarget: FilterCategory;
  image: string;
  alt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  purchasedItem: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const OFFICIAL_LOGO_URL =
  'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/logo.png?v=1754351726&width=600';

export const FALLBACK_LOGO_URL = '/assets/aistudio/image_3b637448.png';

export const QUICK_SEARCH_CHIPS = [
  'Pet Doormat',
  'Wreath',
  'Candle',
  'Teacher Gift',
  'Shell Dish',
  'Crochet',
];

export const HERO_IMAGES = {
  atelier: '/src/assets/images/hero_botanical_atelier_1797595660891.jpg',
  petDoormat:
    'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/12.png?v=1788214858&width=1200',
  hoopWreath:
    'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/4AFCFD68-1D96-4F52-A69F-57ABA0868B2C.jpg?v=1783648742&width=1200',
};

export const FILTER_TABS: FilterCategory[] = [
  'All',
  'Custom Gifts',
  'Wreaths',
  'Candles & Scents',
  'Wood Signs & Decor',
  'Crochet & Accessories',
  'Gift Cards',
];

export const CATEGORIES: CategoryCard[] = [
  {
    id: 'cat-doormats',
    title: 'Custom Gifts & Pet Doormats',
    subtitle: 'Hand-illustrated pet portraits, banners & teacher signs',
    itemCountLabel: '8 Custom Pieces',
    filterTarget: 'Custom Gifts',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/12.png?v=1788214858&width=1200',
    alt: 'Custom hand-illustrated pet portrait coco coir doormat',
  },
  {
    id: 'cat-wreaths',
    title: 'Handmade Wreaths',
    subtitle: 'Wooden hoop pockets, grapevine & evergreen wreaths',
    itemCountLabel: '3 Wreath Styles',
    filterTarget: 'Wreaths',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/4AFCFD68-1D96-4F52-A69F-57ABA0868B2C.jpg?v=1783648742&width=1200',
    alt: 'Minimalist wooden hoop pocket wreath with crocheted florals and greenery',
  },
  {
    id: 'cat-candles',
    title: 'Candles, Scents & Wood Decor',
    subtitle: 'Small-batch soy candles, simmer pots & shell dishes',
    itemCountLabel: '10 Home Accents',
    filterTarget: 'Candles & Scents',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/candles_2.png?v=1763850933&width=1200',
    alt: 'Hand-poured small-batch natural soy wax candles',
  },
  {
    id: 'cat-crochet',
    title: 'Crochet & Keepsake Gifts',
    subtitle: 'Hand-stitched lanyards, ornaments, trivets & wristlets',
    itemCountLabel: '14 Crochet Pieces',
    filterTarget: 'Crochet & Accessories',
    image:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20260814_151051.png?v=1786736269&width=1200',
    alt: 'Hand-crocheted cotton and acrylic yarn lanyards',
  },
];

export const PRODUCTS: Product[] = [
  // 1
  {
    id: 'custom-pet-portrait-doormat',
    name: 'Custom Pet Portrait Doormat – Hand-Designed & Personalized',
    priceLabel: '$70.00 – $120.00',
    basePrice: 70,
    category: 'Custom Gifts',
    badge: 'Most Loved',
    materialHighlight: '100% Coco Coir • Waterproof Seal',
    dimensions: 'Standard 30"×18" or Oversized 3\'×2\'',
    materials: 'Natural coco coir, non-slip backing, UV waterproof sealer',
    studioBlend: true,
    description:
      "Turn your front porch into an unforgettable tribute to your furry companions with a custom hand-illustrated portrait doormat crafted directly from your pet's photo.",
    features: [
      'True-to-life custom pet portrait illustrated directly from your photo',
      'Waterproof rubber coating for deep, vibrant fiber penetration',
      'Finished with a durable outdoor waterproofing sealant spray',
      '100% heavy-duty natural coco coir with sturdy non-slip backing',
    ],
    perfectFor: [
      'Front porch art',
      'Dog & cat lovers',
      'Housewarming gifts',
    ],
    sizeDetail: 'Standard 30"×18" or Oversized 3\'×2\' (1–3 pets)',
    handmadeCare:
      'Checkout, then email a clear front-facing pet photo & greeting to henncrafts@gmail.com with your order #. Approve your digital mock-up within 48 hours before handcrafting begins.',
    variants: [
      { id: 'std-1', label: 'Standard 30"×18" (1 Pet)', price: 70 },
      { id: 'std-2', label: 'Standard (2 Pets)', price: 85 },
      { id: 'std-3', label: 'Standard (3 Pets)', price: 100 },
      { id: 'ovr-1', label: "Oversized 3'×2' (1 Pet)", price: 90 },
      { id: 'ovr-2', label: 'Oversized (2 Pets)', price: 105 },
      { id: 'ovr-3', label: 'Oversized (3 Pets)', price: 120 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/12.png?v=1788214858&width=1200',
    isCustom: true,
    customOptionName: 'Custom Pet Photo Doormat',
  },
  // 2
  {
    id: 'custom-painted-banner',
    name: 'Custom Painted Banner',
    priceLabel: '$50.00 – $70.00',
    basePrice: 50,
    category: 'Custom Gifts',
    materialHighlight: 'Hand-Painted Canvas • 48-Hr Proof',
    dimensions: "3'×3', 3'×4', or 3'×5'",
    materials: 'Heavyweight cotton canvas, archival acrylic paints',
    description:
      'Celebrate life’s milestone moments with an individually hand-painted canvas banner customized around your colors, theme, lettering style, and event.',
    features: [
      'Individually hand-painted heavyweight cotton canvas banner',
      '100% original custom lettering, colors, fonts & bespoke themes',
      'Includes a digital pre-paint proof sent within 48 hours',
    ],
    perfectFor: [
      'Birthdays',
      'Milestones',
      'Baby showers',
      'Graduations',
      'Special events',
    ],
    sizeDetail: "3'×3' Square, 3'×4' Medium, or 3'×5' Large",
    handmadeCare:
      'Email your vision to henncrafts@gmail.com after checkout. Allow 3 weeks production from mockup approval; free local porch pickup available within 20 miles of Columbia, MD (21045).',
    variants: [
      { id: '3x3', label: "3'×3' Square", price: 50 },
      { id: '3x4', label: "3'×4' Medium", price: 60 },
      { id: '3x5', label: "3'×5' Large", price: 70 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/2C38D016-0609-4DF5-82D2-5ED062A8A52E.jpg?v=1784581790&width=1200',
    isCustom: true,
    customOptionName: 'Custom Painted Banner',
  },
  // 3
  {
    id: 'painted-teacher-door-sign',
    name: 'Painted Teacher Door Sign',
    priceLabel: '$35.00',
    basePrice: 35,
    category: 'Custom Gifts',
    badge: 'Bestseller',
    materialHighlight: '14" Birch Round • Hand-Painted',
    dimensions: '14" round',
    materials: 'Sanded birch wood, acrylic paint, twine or ribbon hanger',
    description:
      'Warmly welcome students all year long with a hand-drawn and hand-painted 14-inch wooden classroom door sign tailored to your favorite teacher’s name and style.',
    features: [
      'Hand-drawn and hand-painted solid wooden door sign',
      'Ready to personalize with teacher name, grade, or greeting',
      'Finished with sturdy rustic twine or coordinating ribbon hanger',
    ],
    perfectFor: [
      'Classrooms',
      'Back-to-school',
      'Teacher appreciation gifts',
    ],
    sizeDetail: '14" round wood sign',
    handmadeCare:
      'Email personalization details to henncrafts@gmail.com after ordering; slight hand-painted brushstroke variations make each sign uniquely charming.',
    variants: [
      { id: 'pencil', label: 'Pencil', price: 35 },
      { id: 'comp-book', label: 'Composition Book', price: 35 },
      { id: 'paper-bow', label: 'Paper + Pencil Bow', price: 35 },
      { id: 'crayons', label: 'Crayons', price: 35 },
    ],
    videos: [
      {
        label: 'Video',
        mp4: 'https://hennessiehandcrafted.myshopify.com/cdn/shop/videos/c/vp/a06e83beda6f4e4db01d1f253af8978c/a06e83beda6f4e4db01d1f253af8978c.HD-1080p-7.2Mbps-88963763.mp4?v=0',
        poster:
          'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/preview_images/a06e83beda6f4e4db01d1f253af8978c.thumbnail.0000000000_2048x.jpg?v=1784077837',
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/42618B57-67C7-415F-B8D1-CA2675DD227E.jpg?v=1784198469&width=1946',
    isCustom: true,
    customOptionName: 'Painted Teacher Door Sign',
  },
  // 4
  {
    id: 'teacher-gift-eraser-kit',
    name: 'Teacher Gift | Eraser Kit',
    priceLabel: '$15.00 – $18.00',
    basePrice: 15,
    category: 'Custom Gifts',
    materialHighlight: 'Custom Vinyl Eraser + 2 Markers',
    dimensions: 'Compact gift set',
    materials: 'Felt whiteboard eraser, permanent vinyl, 2 dry-erase markers',
    description:
      'A thoughtful, practical classroom staple wrapped with ribbon and ready to hand right to an educator — combining a custom vinyl whiteboard eraser with fresh markers.',
    features: [
      'One crisp permanent-vinyl whiteboard eraser plus two black dry-erase markers',
      'Ribbon-packaged and ready for effortless gifting',
      'Available in signature teacher phrases or custom script/print name fonts',
    ],
    perfectFor: [
      'Classrooms',
      'Offices',
      'Home planners',
      'Teacher gifts',
    ],
    sizeDetail: 'Compact ribbon-wrapped gift set',
    handmadeCare:
      'For personalized name options, email your custom text to henncrafts@gmail.com to receive a 48-hour layout proof.',
    variants: [
      { id: 'teacherlife', label: '#teacherlife', price: 15 },
      { id: 'chaos', label: 'Chaos Coordinator', price: 15 },
      { id: 'work-of-heart', label: 'Teaching is a work of Heart', price: 15 },
      { id: 'script', label: 'Personalized Script Font', price: 18 },
      { id: 'print', label: 'Personalized Print Font', price: 18 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/IMG_2716.jpg?v=1777587157&width=1200',
    isCustom: true,
    customOptionName: 'Teacher Gift Eraser Kit',
  },
  // 5
  {
    id: 'forever-roses',
    name: 'Forever Roses',
    priceLabel: '$15.00 – $80.00',
    basePrice: 15,
    category: 'Custom Gifts',
    materialHighlight: 'Hand-Crocheted Yarn Blooms',
    dimensions: 'Full-stem rose (slight handmade variations)',
    materials: 'Soft high-quality yarn, wrapped floral stem',
    description:
      'Give a bouquet that blooms indefinitely. Each rose is meticulously hand-crocheted petal by petal so your sentimental gift never fades, wilts, or browns.',
    features: [
      'Hand-crocheted petal by petal using soft, high-quality yarn',
      'Everlasting keepsake bloom that never wilts or browns',
      'Designed as a decorative heirloom keepsake (not a toy)',
    ],
    perfectFor: [
      "Valentine's Day",
      'Anniversaries',
      'Weddings',
      'Memorials',
      'Just-because gifting',
    ],
    sizeDetail: 'Full-stem rose with natural handmade proportions',
    handmadeCare:
      'Display indoors away from open flames and spot clean gently; due to hand-crocheted craftsmanship, no two roses are exactly alike.',
    variants: [
      { id: 'single', label: 'Single Rose', price: 15 },
      { id: 'set-3', label: 'Set of 3 Roses', price: 40 },
      { id: 'set-6', label: 'Set of 6 Roses', price: 80 },
    ],
    videos: [
      {
        label: 'Video',
        mp4: 'https://hennessiehandcrafted.myshopify.com/cdn/shop/videos/c/vp/15f927e7078347b4989da70599dda16f/15f927e7078347b4989da70599dda16f.HD-1080p-7.2Mbps-67237111.mp4?v=0',
        poster:
          'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/preview_images/15f927e7078347b4989da70599dda16f.thumbnail.0000000000_2048x.jpg?v=1768767605',
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/DF0B6CAE-5753-4DA2-8FB7-CCDB621FD61F.jpg?v=1770434245&width=1200',
  },
  // 6
  {
    id: 'reading-pillows',
    name: 'Reading Pillows',
    priceLabel: '$20.00 – $45.00',
    basePrice: 20,
    category: 'Custom Gifts',
    materialHighlight: 'Cotton Book Pocket • Cover or Insert',
    dimensions: '12" or 18"',
    materials: 'Contrasting cotton fabrics, stitched carry handle, optional poly insert',
    description:
      'Built for cozy reading corners and long road trips, these custom pocket book pillows stash favorite novels, journals, tablets, or e-readers right inside a deep front pocket.',
    features: [
      'Handcrafted pocket book pillow with a deep two-tone front pocket for books, e-readers, or tablets',
      'Sturdy fabric carrying handle sewn cleanly along the top edge',
      'Choose just the removable cover or ready-to-cuddle with a plush polyester fiber insert',
    ],
    perfectFor: [
      'Bookworms of all ages',
      'Students',
      'Grandparents',
      'Travel & cozy couch reading',
    ],
    sizeDetail: '12" compact or 18" full reading cushion',
    handmadeCare:
      'Carefully stitched in curated contrasting fabric patterns (A–J) in small studio batches; books shown in styling photos are not included.',
    variants: [
      { id: '12-cover', label: '12" Cover Only', price: 20 },
      { id: '12-insert', label: '12" With Insert', price: 30 },
      { id: '18-cover', label: '18" Cover Only', price: 35 },
      { id: '18-insert', label: '18" With Insert', price: 45 },
    ],
    videos: [
      {
        label: 'Video 1',
        mp4: 'https://hennessiehandcrafted.myshopify.com/cdn/shop/videos/c/vp/caf2b2784fbe480ba6cd3c139052c83e/caf2b2784fbe480ba6cd3c139052c83e.HD-1080p-7.2Mbps-103009711.mp4?v=0',
        poster:
          'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/preview_images/caf2b2784fbe480ba6cd3c139052c83e.thumbnail.0000000000_2048x.jpg?v=1795793297',
      },
      {
        label: 'Video 2',
        mp4: 'https://hennessiehandcrafted.myshopify.com/cdn/shop/videos/c/vp/d3d2a9440c64486eabdd923f1da7b4de/d3d2a9440c64486eabdd923f1da7b4de.HD-1080p-7.2Mbps-63102748.mp4?v=0',
        poster:
          'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/preview_images/d3d2a9440c64486eabdd923f1da7b4de.thumbnail.0000000000_2048x.jpg?v=1763436395',
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/B23F2D13-0103-4EBB-A766-3914C4535674.jpg?v=1763471106&width=1200',
  },
  // 7
  {
    id: 'pet-bandana-over-the-collar',
    name: 'Pet Bandana | Over-the-Collar',
    priceLabel: '$13.00 – $18.00',
    basePrice: 13,
    category: 'Custom Gifts',
    materialHighlight: 'Reversible Cotton • No-Knot Fit',
    dimensions: 'Small, Medium, Large',
    materials: '100% breathable cotton prints, double-stitched seams',
    studioBlend: true,
    description:
      'Skip bulky knots and finicky snaps — this reversible small-batch bandana slides neatly right over your dog or cat’s everyday collar for comfortable, stay-put style.',
    features: [
      'Slips directly over your pet’s collar with zero knots or snaps',
      'Reversible design gives two tailored fabric looks in one piece',
      'Available in classic motifs and Maryland gameday team prints',
    ],
    perfectFor: [
      'Everyday walks',
      'Family photos & holidays',
      'Dogs & cats',
    ],
    sizeDetail: 'Small, Medium, Large collar channel sizes',
    handmadeCare:
      'Cut and sewn in small batches; exact print placement varies slightly for a one-of-a-kind fit.',
    variants: [
      { id: 'classic', label: 'Classic Prints (S/M/L)', price: 13 },
      { id: 'team', label: 'Team Prints — Ravens / Commanders / UMD (S/M/L)', price: 15 },
      { id: 'reversible-team', label: 'Ravens–Commanders Reversible (S/M/L)', price: 18 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20261108_025410.jpg?v=1794124518&width=1200',
  },
  // 8
  {
    id: 'oakland-mills-class-of-2030-sticker',
    name: 'Oakland Mills HS Class of 2030 Sticker',
    priceLabel: '$3.00 – $5.00',
    basePrice: 3,
    category: 'Custom Gifts',
    materialHighlight: '2.5" Waterproof Fundraiser Vinyl',
    dimensions: '2.5" circular diameter',
    materials: 'Durable orange-and-black vinyl, Class of 2030 fundraiser',
    description:
      'Show Scorpion pride while directly backing local students — featuring bold orange-and-black artwork created by Oakland Mills Class of 2030 Treasurer Audrey Hennessie.',
    features: [
      'Bold orange-and-black Scorpion artwork by Class of 2030 Treasurer Audrey Hennessie',
      '100% of proceeds directly support Oakland Mills HS Class of 2030',
      'Crisp, vibrant vinyl die-cut finish built for daily carry',
    ],
    perfectFor: [
      'Laptops',
      'Water bottles',
      'Notebooks',
      'Lockers',
    ],
    sizeDetail: '2.5" circular diameter',
    handmadeCare: 'Local Columbia, MD community fundraiser edition.',
    variants: [
      { id: 'one', label: 'One Sticker', price: 3 },
      { id: 'set-two', label: 'Set of Two', price: 5 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/IMG_2200.jpg?v=1796700869&width=1200',
  },

  // 9
  {
    id: 'frosted-evergreen-berry-holiday-wreath',
    name: 'Frosted Evergreen & Berry Holiday Wreath',
    priceLabel: '$45.00',
    basePrice: 45,
    category: 'Wreaths',
    badge: 'Seasonal Favorite',
    materialHighlight: 'Frosted Eucalyptus, Pine & Berries',
    dimensions: 'Full standard door wreath',
    materials: 'Faux pine needles, frosted eucalyptus, natural pinecones, red berries',
    studioBlend: true,
    description:
      'Bring crisp winter woodland texture to your front entryway with layered frosted eucalyptus, textured evergreen needles, real pinecones, and bright berry clusters.',
    features: [
      'Lush layered mix of faux pine needles and frosted eucalyptus leaves',
      'Accented with natural pinecones and vibrant red berry clusters',
      'Structured base ready to hang on doors or above mantels',
    ],
    perfectFor: [
      'Front door welcome',
      'Entryway mirror or wall',
      'Holiday mantel',
    ],
    sizeDetail: 'Full standard door wreath',
    handmadeCare:
      'Handcrafted in limited small seasonal batches for lasting holiday warmth year after year.',
    variants: [{ id: 'standard', label: 'Standard', price: 45 }],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20261110_181522.jpg?v=1794357249&width=1200',
  },
  // 10
  {
    id: 'wreath-grapevine',
    name: 'Wreath | Grapevine',
    priceLabel: '$35.00 – $45.00',
    basePrice: 35,
    category: 'Wreaths',
    materialHighlight: 'Natural Grapevine & Ribbon Bow',
    dimensions: '14" or 18" diameter',
    materials: 'Interwoven natural grapevine base, botanical florals, seasonal ribbon',
    studioBlend: true,
    description:
      'Richly textured interwoven natural grapevine wreaths dressed in vibrant seasonal florals, festive accents, and hand-tied ribbon bows from autumn harvest through winter.',
    features: [
      'Interwoven rustic natural grapevine wreath frame',
      'Layered vibrant seasonal florals, thematic accents & wired ribbon bows',
      'Arrives completely balanced and ready to hang',
    ],
    perfectFor: [
      'Front doors',
      'Covered entryways',
      'Autumn through winter decor',
    ],
    sizeDetail: '14" or 18" diameter grapevine wreath',
    handmadeCare:
      'Handcrafted with love in Columbia, MD for a cozy, welcoming home; keep under a covered porch to preserve delicate accents.',
    variants: [
      { id: 'burlap-14', label: 'Burlap Bow 14"', price: 35 },
      { id: 'fall-18', label: 'Fall Leaves Bow 18"', price: 45 },
      { id: 'hanukkah-18', label: 'Hanukkah 18"', price: 45 },
      { id: 'gingerbread-18', label: 'Gingerbread 18"', price: 45 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/3C5BD065-A74F-44A8-A321-387F353D42AB.png?v=1792607418&width=1200',
    isCustom: true,
    customOptionName: 'Custom Handmade Wreath',
  },
  // 11
  {
    id: 'wreath-wooden-hoop-pocket',
    name: 'Wreath | Wooden Hoop Pocket',
    priceLabel: '$38.00 – $55.00',
    basePrice: 38,
    category: 'Wreaths',
    badge: 'Bestseller',
    materialHighlight: 'Wood Hoop • Crocheted Blooms',
    dimensions: '12" or 14" wooden hoop',
    materials: 'Natural wood hoop, stitched pocket, crocheted flowers & greenery',
    description:
      'Clean architectural lines meet handmade botanical charm — our signature lightweight wooden hoop wreath features a tailored stitched pocket bursting with seasonal stems or crocheted blooms.',
    features: [
      'Minimalist natural wood hoop frame with an integrated botanical pocket',
      'Styled with hand-crocheted flowers, dried stems, or lush greenery',
      'Featherweight silhouette fits easily behind storm doors and slim walls',
    ],
    perfectFor: [
      'Storm-door front doors',
      'Interior walls & mantels',
      'Farmhouse, modern & boho spaces',
    ],
    sizeDetail: '12" or 14" wooden hoop frame',
    handmadeCare:
      'Easily swap seasonal stems throughout the year; finished with natural rustic warmth.',
    variants: [
      { id: '12-hello', label: '12" Hello / Pumpkin', price: 38 },
      { id: '14-welcome', label: '14" Hello / Welcome / Season\'s Greetings', price: 45 },
      { id: '12-crochet', label: '12" Crocheted Flowers & Green Stripe Bow', price: 55 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/4AFCFD68-1D96-4F52-A69F-57ABA0868B2C.jpg?v=1783648742&width=1200',
    isCustom: true,
    customOptionName: 'Custom Handmade Wreath',
  },

  // 12
  {
    id: 'candles-small-batch',
    name: 'Candles | Small Batch',
    priceLabel: '$15.00',
    basePrice: 15,
    category: 'Candles & Scents',
    badge: 'Bestseller',
    materialHighlight: '5 oz Small-Batch Soy Wax',
    dimensions: '5 oz glass jar',
    materials: '100% natural soy wax, cotton wick, clean fragrance oils',
    studioBlend: true,
    description:
      'Hand-poured in small Columbia batches using 100% natural soy wax for a clean, eco-conscious slow burn and rich seasonal scent throw across your living space.',
    features: [
      'Hand-poured 5 oz natural 100% soy wax',
      'Clean, eco-friendly slow burn with crisp scent throw',
      'Phthalate-free seasonal small-batch fragrance blends',
    ],
    perfectFor: [
      'Cozy evening ambiance',
      'Handmade gift baskets',
      'Pairing with home decor',
    ],
    sizeDetail: '5 oz glass jar (approx. 35-hour burn)',
    handmadeCare:
      'Poured in limited small batches with care in every jar; trim cotton wick to 1/4" before each lighting.',
    variants: [
      { id: 'hanukkah-sufganiyot', label: 'Hanukkah Sufganiyot (Seasonal Batch)', price: 15 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/candles_2.png?v=1763850933&width=1200',
  },
  // 13
  {
    id: 'simmer-scents',
    name: 'Simmer Scents',
    priceLabel: '$15.00',
    basePrice: 15,
    category: 'Candles & Scents',
    materialHighlight: 'Dehydrated Citrus & Whole Spices',
    dimensions: '12×20 cm pouch',
    materials: 'Dried citrus, apples, whole cinnamon, cloves & star anise',
    studioBlend: true,
    description:
      'Fill your whole home with the comforting aroma of simmering citrus, warm orchard apple, and whole baking spices — completely flame-free and reusable up to three times.',
    features: [
      'Carefully dehydrated natural stovetop simmer-pot botanicals',
      'Zero artificial aerosols — pure aromatic steam',
      'Reusable up to 3 simmers when cooled and refrigerated between uses',
    ],
    perfectFor: [
      'Kitchens & open living rooms',
      'Holiday hosting',
      'Mindful flame-free fragrance',
    ],
    sizeDetail: '12×20 cm sealed botanical pouch',
    handmadeCare:
      'Add contents to a small saucepan of water and simmer on low; refrigerate in an airtight jar between up to 3 uses.',
    variants: [
      { id: 'cinnamon-spice', label: 'Cinnamon + Spice', price: 15 },
      { id: 'apple-cider', label: 'Apple Cider', price: 15 },
      { id: 'golden-light', label: 'Golden Light', price: 15 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20261124_154613.png?v=1795553190&width=1200',
  },
  // 14
  {
    id: 'wax-brittle',
    name: 'Wax Brittle',
    priceLabel: '$15.00',
    basePrice: 15,
    category: 'Candles & Scents',
    materialHighlight: 'Flame-Free Soy Wax Melt Brittle',
    dimensions: 'Small-batch break-apart pack',
    materials: 'Small-batch soy wax blend, botanical fragrance oils',
    description:
      'Snap off just as much or as little fragrance as you want with small-batch poured wax brittle — delivering clean, wickless room scent in any standard warmer.',
    features: [
      'Hand-poured break-apart wax melt brittle compatible with all standard warmers',
      'Flame-free fragrance option safer around playful pets and kids',
      'Strong, steady aroma release across seasonal spice notes',
    ],
    perfectFor: [
      'Everyday scenting',
      'Teacher & host gifts',
      'Seasonal fragrance rotation',
    ],
    sizeDetail: 'Small-batch break-apart pouch',
    handmadeCare:
      'Hand-poured in small batches for consistent scent throw; place 1–2 broken shards in a clean warmer dish.',
    variants: [
      { id: 'cinnamon-spice', label: 'Cinnamon + Spice', price: 15 },
      { id: 'peppermint-vanilla', label: 'Peppermint + Vanilla Spice', price: 15 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/FullSizeRender_4da981c6-88ba-4014-b49b-ad27db93bc39.jpg?v=1763422546&width=1200',
  },
  // 15
  {
    id: 'simmer-scent-ornament',
    name: 'Simmer Scent Ornament',
    priceLabel: '$22.00',
    basePrice: 22,
    category: 'Candles & Scents',
    soldOut: true,
    materialHighlight: 'Spice-Filled Ornament • Kraft Tag',
    dimensions: 'Standard ornament bauble',
    materials: 'Clear shatter-proof bauble, dried citrus & spices, kraft label',
    studioBlend: true,
    description:
      'Two holiday traditions tucked into one keepsake bauble: hang it as a botanical ornament on your tree, then pour the whole spices into a stovetop pot after the season.',
    features: [
      'Clear shatter-proof bauble packed with dried citrus, cinnamon, clove, star anise, ginger & cardamom',
      'Finished with a stamped kraft instruction tag and hand-tied fabric bow',
      'Doubles as both visual tree decor and stovetop potpourri',
    ],
    perfectFor: [
      'Christmas tree ornament + potpourri',
      'Hostess gifts',
      'Stocking stuffers',
    ],
    sizeDetail: 'Standard shatter-proof ornament bauble',
    handmadeCare: 'All-natural dried botanicals and culinary whole spices.',
    variants: [
      {
        id: 'sold-out-bauble',
        label: 'Apple Cider / Spiced Cookie / Cinnamon + Spice',
        price: 22,
        soldOut: true,
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20261108_025154.jpg?v=1794124601&width=1200',
  },

  // 16
  {
    id: 'wood-sign-round-hanging-holiday',
    name: 'Wood Sign, Round | Hanging Holiday',
    priceLabel: '$25.00',
    basePrice: 25,
    category: 'Wood Signs & Decor',
    materialHighlight: '14" Handcrafted Round Holiday Wood',
    dimensions: '14" wood round (18–22" total hanging height)',
    materials: 'Quality crafted wood round, crisp lettering, sturdy hanger & bow',
    description:
      'Greet winter guests with thoughtfully crafted round wooden door signs celebrating Kwanzaa and classic seasonal traditions in crisp graphic contrast.',
    features: [
      'Individually crafted quality wood round sign with crisp holiday lettering',
      'Includes sturdy balanced hanger and seasonal bow finish',
      'Arrives completely assembled and ready to hang',
    ],
    perfectFor: [
      'Holiday front doors',
      'Covered entryways & mantels',
      'Hostess & housewarming gifts',
    ],
    sizeDetail: '14" wood round (18–22" total hanging height)',
    handmadeCare:
      'Display under a covered porch or sheltered interior doorway to protect lettering and ribbon embellishments.',
    variants: [
      { id: 'happy-kwanzaa', label: 'Happy Kwanzaa', price: 25 },
      { id: 'kwanzaa-blessings', label: 'Kwanzaa Blessings', price: 25 },
      { id: 'seasons-greetings', label: "Season's Greetings", price: 25 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/B9F4D508-DCD5-4CF8-B071-82A684B75F76.jpg?v=1763379802&width=1200',
  },
  // 17
  {
    id: 'hand-painted-seasonal-wooden-cutting-board',
    name: 'Hand-Painted Seasonal Wooden Cutting Board (Decor)',
    priceLabel: '$28.00',
    basePrice: 28,
    category: 'Wood Signs & Decor',
    materialHighlight: '15"×7" Hand-Painted Acacia Board',
    dimensions: '15" × 7" paddle board',
    materials: 'Natural acacia wood paddle, original acrylic artwork, jute twine',
    studioBlend: true,
    description:
      'Style warm rustic charm onto kitchen shelves and open counters with an acacia paddle board featuring hand-painted original acrylic artwork.',
    features: [
      'Solid natural acacia wood paddle board silhouette',
      'Original hand-painted acrylic seasonal illustration',
      'Pre-strung with natural jute twine for effortless wall hanging',
    ],
    perfectFor: [
      'Kitchen open shelving',
      'Seasonal mantels & walls',
      'Autumn & Hanukkah tablescapes',
    ],
    sizeDetail: '15" × 7" decorative wooden paddle',
    handmadeCare:
      'Decorative use only (not intended for cutting or food prep); wipe gently with a dry or lightly dampened cloth and never submerge.',
    variants: [
      { id: 'pumpkin-2', label: 'Pumpkin - 2', price: 28 },
      { id: 'hanukkah', label: 'Hanukkah', price: 28 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20261116_132218.png?v=1794853438&width=1200',
  },
  // 18
  {
    id: 'wall-sign-hanging-canvas',
    name: 'Wall Sign | Hanging Canvas',
    priceLabel: '$20.00',
    basePrice: 20,
    category: 'Wood Signs & Decor',
    materialHighlight: 'Cotton Canvas & Hanging Rope',
    dimensions: 'Ready-to-hang wall canvas',
    materials: 'Clean white cotton canvas, fade-resistant vinyl lettering, hanging rope',
    studioBlend: true,
    description:
      'Inspire classrooms, offices, and study nooks with a light, modern hanging canvas sign showcasing crisp typography suspended from natural rope.',
    features: [
      'Crisp fade-resistant permanent vinyl print on crisp white canvas',
      'Sturdy natural hanging rope loop pre-attached',
      'Lightweight modern framing installs with a single hook or tack',
    ],
    perfectFor: [
      'Classrooms & counseling offices',
      'Bedrooms & entryways',
      'Teacher appreciation gifts',
    ],
    sizeDetail: 'Ready-to-hang vertical canvas banner',
    handmadeCare:
      'Individually pressed and finished in-house for sharp, high-contrast typography.',
    variants: [
      { id: 'work-of-heart', label: 'Teaching is a work of Heart', price: 20 },
      { id: 'teach-love-inspire', label: 'Teach. Love. Inspire.', price: 20 },
      { id: 'future-world', label: 'The future of the world is in my classroom.', price: 20 },
      { id: 'match-energy', label: 'I Match Energy', price: 20 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/EB7F8465-85A9-478A-92E8-001C600C52D3.png?v=1763522927&width=1200',
  },
  // 19
  {
    id: 'decoupage-shell-trinket-dishes',
    name: 'Decoupage Shell Trinket Dishes',
    priceLabel: '$22.00 – $25.00',
    basePrice: 22,
    category: 'Wood Signs & Decor',
    badge: 'Local Craft',
    materialHighlight: 'Assateague Oyster Shell • Gold Trim',
    dimensions: 'Natural oyster shell (each unique)',
    materials: 'Assateague Island oyster shell, decoupage art, gold rim seal',
    studioBlend: true,
    description:
      'Each trinket dish begins as an authentic oyster shell gathered by the maker and her children along Assateague Island, then preserved and finished with botanical, coastal, or Maryland art.',
    features: [
      'Real oyster shells hand-picked on Assateague Island by the maker and her children',
      'Hand-applied floral, Maryland pride & coastal fine-art decoupage',
      'Sealed glaze interior with hand-painted gold rim edging',
    ],
    perfectFor: [
      'Rings & daily earrings',
      'Bedside & entryway catchall trays',
      'Vanities & Maryland gifts',
    ],
    sizeDetail: 'Natural Assateague oyster shell (approx. 4"–5", each unique)',
    handmadeCare:
      'Every natural shell varies organically in contour and curvature; wipe gently with a dry cloth.',
    variants: [
      { id: 'classic-22', label: 'Black-Eyed Susan / Green Bird / Hanukkah', price: 22 },
      {
        id: 'artisan-25',
        label: 'Floral / Green Floral / Geometric / Starry Night / Turtle & Starfish / Water Lily',
        price: 25,
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom-20261122-101244.png?v=1795360483&width=1200',
  },
  // 20
  {
    id: 'ornament-decoupage-shell',
    name: 'Ornament | Decoupage Shell',
    priceLabel: '$13.00 – $15.00',
    basePrice: 13,
    category: 'Wood Signs & Decor',
    materialHighlight: 'Assateague Shell • Gold Edge',
    dimensions: '3.5"–5" (naturally varies)',
    materials: 'Authentic oyster shell, decoupage motif, gold rim, jute & wooden bead',
    description:
      'Bring Maryland shoreline heritage onto your tree or decorative bowls with real cleaned Assateague oyster shells hand-finished with gold edging and rustic bead hangers.',
    features: [
      'Authentic Assateague Island oyster shell cleaned and preserved',
      'Hand-applied Coastal, Holiday, Maryland, Sea Turtle, Nutcracker & Santa motifs',
      'Finished with painted gold edging and jute loop accented by a smooth wooden bead',
    ],
    perfectFor: [
      'Christmas trees',
      'Coastal homes & beach lovers',
      'Stocking stuffers & decorative shelf bowls',
    ],
    sizeDetail: '3.5"–5" natural shell span (varies organically)',
    handmadeCare:
      'Hand-collected, thoroughly cleaned, preserved, and turned into small coastal keepsake works of art.',
    variants: [
      { id: 'small-13', label: 'Small (Coastal / Holiday / Maryland / Sea Turtle / Nutcracker / Santa)', price: 13 },
      { id: 'large-15', label: 'Large (Coastal / Holiday / Maryland / Sea Turtle / Nutcracker / Santa)', price: 15 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/IMG-4423.jpg?v=1794215690&width=1200',
  },
  // 21
  {
    id: 'maryland-home-pressed-black-eyed-susan-ornament',
    name: 'Maryland "Home" Pressed Black-Eyed Susan Glass Ornament',
    priceLabel: '$18.00',
    basePrice: 18,
    category: 'Wood Signs & Decor',
    soldOut: true,
    materialHighlight: 'Pressed MD Wildflower & Brass Frame',
    dimensions: 'Geometric hexagon ornament',
    materials: 'Double-pane gold brass frame, real pressed Black-Eyed Susans, silk ribbon',
    studioBlend: true,
    description:
      'A botanical tribute to Old Line State roots — preserving real pressed Maryland Black-Eyed Susans between double-pane glass inside an heirloom gold hexagon frame.',
    features: [
      'Real hand-pressed Maryland Black-Eyed Susans suspended between double-pane glass',
      'Gold-toned hexagon brass frame accented with a black Maryland heart decal',
      'Finished with frayed crimson silk chiffon hanging ribbon',
    ],
    perfectFor: [
      'Maryland state pride',
      'Keepsake holiday decor',
      'Year-round sunlit window display',
    ],
    sizeDetail: 'Geometric hexagon glass frame ornament',
    handmadeCare:
      'Keep out of direct harsh sunlight to preserve vivid natural petal pigments; handle glass gently.',
    variants: [{ id: 'hexagon', label: 'Hexagon Glass Frame', price: 18, soldOut: true }],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20261202_161955.jpg?v=1796246476&width=1200',
  },

  // 22
  {
    id: 'ornament-crocheted-bauble',
    name: 'Ornament | Crocheted Bauble',
    priceLabel: '$12.00',
    basePrice: 12,
    category: 'Crochet & Accessories',
    materialHighlight: 'Hand-Crocheted Chunky Yarn',
    dimensions: 'Approx. 3"–3.5" diameter',
    materials: 'Soft premium yarn over durable ornament core, rustic twine loop',
    studioBlend: true,
    description:
      'Tactile chunky stitches and braided yarn cables turn classic round ornaments into shatter-proof, pet-friendly heirloom decorations with cozy hygge warmth.',
    features: [
      'Hand-crocheted with soft premium yarn over a lightweight durable core',
      'Rich chunky stitches and sculptural braided cable details',
      'Lightweight, shatter-proof & topped with a rustic twine hanger',
    ],
    perfectFor: [
      'Christmas trees & garlands',
      'Gift toppers',
      'Stocking stuffers & hygge decor',
    ],
    sizeDetail: 'Approx. 3"–3.5" diameter',
    handmadeCare:
      'Created in small batches; subtle variations in stitch tension make each bauble special.',
    variants: [
      { id: 'red-star', label: 'Red / Star Stitch', price: 12 },
      { id: 'beige-wheat', label: 'Beige / Wheat Stitch', price: 12 },
    ],
    videos: [
      {
        label: 'Video',
        mp4: 'https://hennessiehandcrafted.myshopify.com/cdn/shop/videos/c/vp/d5b52e179b2b47d78240d44de20b581b/d5b52e179b2b47d78240d44de20b581b.HD-1080p-7.2Mbps-100442181.mp4?v=0',
        poster:
          'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/preview_images/d5b52e179b2b47d78240d44de20b581b.thumbnail.0000000000_2048x.jpg?v=1794125623',
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/FF55CA3F-568B-4ADE-B8A8-3AA1F45B0DC4.png?v=1763398118&width=1200',
  },
  // 23
  {
    id: 'ornament-crocheted-santa-gnome',
    name: 'Ornament | Crocheted Santa Gnome',
    priceLabel: '$10.00',
    basePrice: 10,
    category: 'Crochet & Accessories',
    materialHighlight: 'Soft Yarn & Wooden Bead Nose',
    dimensions: 'Approx. 5"–6" tall',
    materials: 'Soft acrylic yarn, fluffy faux beard, wooden bead nose, jute twine',
    studioBlend: true,
    description:
      'Playful folklore meets winter fiber art — a plump hand-crocheted Santa gnome wearing a crimson pointed hat over a fluffy beard and wooden bead nose.',
    features: [
      'Soft acrylic yarn crocheted hat paired with a lush fluffy white beard',
      'Signature smooth wooden bead nose detail',
      'Lightweight natural jute twine hanger for effortless branch placement',
    ],
    perfectFor: [
      'Tree trimming',
      'Stocking stuffers',
      'Tiered trays & farmhouse/boho holiday decor',
    ],
    sizeDetail: 'Approx. 5"–6" tall',
    handmadeCare:
      'Individually crafted in small batches; every gnome carries its own charming personality.',
    variants: [{ id: 'red', label: 'Red', price: 10 }],
    videos: [
      {
        label: 'Video',
        mp4: 'https://hennessiehandcrafted.myshopify.com/cdn/shop/videos/c/vp/fc7d9b597fc0486abec8dcecfdbedbca/fc7d9b597fc0486abec8dcecfdbedbca.HD-1080p-7.2Mbps-100442179.mp4?v=0',
        poster:
          'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/preview_images/fc7d9b597fc0486abec8dcecfdbedbca.thumbnail.0000000000_2048x.jpg?v=1794125619',
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/157476C0-5133-4AC5-AC69-7F4509ED3195.png?v=1763397994&width=1200',
  },
  // 24
  {
    id: 'ornament-crocheted-snowflake',
    name: 'Ornament | Crocheted Snowflake',
    priceLabel: '$12.00',
    basePrice: 12,
    category: 'Crochet & Accessories',
    materialHighlight: 'Plush Hand-Crocheted Snowflake',
    dimensions: '3.5"–4" diameter (~7" total hanging length)',
    materials: 'Plush white yarn, rustic jute twine loop, smooth wooden bead',
    studioBlend: true,
    description:
      'Crisp snowy white crochet texture softened with a warm wooden bead accent along a rustic jute loop — equally lovely on evergreen boughs or tied onto wrapped presents.',
    features: [
      'Individually hand-crocheted in plush crisp white yarn',
      'Includes rustic jute twine hanging loop accented with a smooth wood bead',
      'Shatter-proof softness ideal around young kids and pets',
    ],
    perfectFor: [
      'Christmas trees, wreaths & garlands',
      'Window accents',
      'Gift package tags & teacher/hostess gifts',
    ],
    sizeDetail: '3.5"–4" diameter (~7" total hanging length)',
    handmadeCare:
      'Spot-clean gently only and store flat in a cool, dry place when out of season.',
    variants: [{ id: 'round-white', label: 'Round / White', price: 12 }],
    videos: [
      {
        label: 'Video',
        mp4: 'https://hennessiehandcrafted.myshopify.com/cdn/shop/videos/c/vp/55f59ec723514743820c1a79a6400f16/55f59ec723514743820c1a79a6400f16.HD-1080p-7.2Mbps-100442180.mp4?v=0',
        poster:
          'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/preview_images/55f59ec723514743820c1a79a6400f16.thumbnail.0000000000_2048x.jpg?v=1794125625',
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/IMG-9378.png?v=1763398270&width=1200',
  },
  // 25
  {
    id: 'ornament-crocheted-tree',
    name: 'Ornament | Crocheted Tree',
    priceLabel: '$12.00',
    basePrice: 12,
    category: 'Crochet & Accessories',
    materialHighlight: 'Textured Mini Trees • Wood Topper',
    dimensions: 'Approx. 3"–4" tall',
    materials: 'Textured farmhouse yarn, wooden star/snowflake topper, jute hanger',
    studioBlend: true,
    description:
      'Miniature pine trees sculpted from nubby crocheted stitches and crowned with natural wooden star toppers in serene beige or evergreen tones.',
    features: [
      'Miniature textured crocheted Christmas tree in tactile stitches',
      'Topped with a charming natural wooden star or snowflake accent',
      'Natural jute twine hanger loop included',
    ],
    perfectFor: [
      'Tree ornaments & tabletop mini trees',
      'Wrapped gift tie-ons',
      'Farmhouse decorative bowl fillers',
    ],
    sizeDetail: 'Approx. 3"–4" tall',
    handmadeCare: 'Hand-crocheted in cozy, timeless farmhouse tones.',
    variants: [
      { id: 'beige', label: 'Beige', price: 12 },
      { id: 'green', label: 'Green', price: 12 },
    ],
    videos: [
      {
        label: 'Video',
        mp4: 'https://hennessiehandcrafted.myshopify.com/cdn/shop/videos/c/vp/e09a7adf64f143698989c85edbe7b805/e09a7adf64f143698989c85edbe7b805.HD-1080p-7.2Mbps-100442182.mp4?v=0',
        poster:
          'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/preview_images/e09a7adf64f143698989c85edbe7b805.thumbnail.0000000000_2048x.jpg?v=1794125619',
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/3B1F0167-1E85-4EFF-9D65-A77D36605343.png?v=1763398046&width=1200',
  },
  // 26
  {
    id: 'crochet-bobble-fidget-keychain',
    name: 'Crochet Bobble Fidget Keychain | Quiet Sensory Bag Clip',
    priceLabel: '$10.00',
    basePrice: 10,
    category: 'Crochet & Accessories',
    materialHighlight: 'Squishy Bobble Stitch • Silver Clasp',
    dimensions: 'Compact palm-sized clip',
    materials: 'Squishy cotton-blend yarn, silent tactile stitch, silver swivel clasp',
    studioBlend: true,
    description:
      'A whisper-quiet, deeply satisfying sensory companion crafted in raised squishy bobble stitches that pop gently beneath fingertips without making classroom or office noise.',
    features: [
      'Raised squishy bobble-stitch tactile yarn texture',
      '100% silent fidgeting for quiet spaces and focus',
      'Sturdy silver metal swivel clasp clips right to bags or zippers',
    ],
    perfectFor: [
      'Classrooms & focus desks',
      'Offices & commuting travel',
      'Backpacks, keys & lanyards',
    ],
    sizeDetail: 'Compact palm-sized sensory clip',
    handmadeCare:
      'Spot clean with cold water and air dry flat (adapted from The Crochet Fairy pattern).',
    variants: [
      { id: 'orange-white', label: 'Orange and White', price: 10 },
      { id: 'green-purple', label: 'Green and Purple', price: 10 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/AFDA6E3C-AD27-42FA-9842-E267EFEB7C1B.png?v=1786756154&width=1200',
  },
  // 27
  {
    id: 'crocheted-card-holder',
    name: 'Crocheted Card Holder',
    priceLabel: '$10.00 – $20.00',
    basePrice: 10,
    category: 'Crochet & Accessories',
    materialHighlight: 'Cotton Blend • Antique Snap Clasp',
    dimensions: 'Compact pocket-sized mini wallet',
    materials: 'Soft cotton/acrylic yarn blend, antique-finish metal snap button',
    description:
      'Swap bulky leather wallets for a soft, structured mini crochet wallet in tight pocket-safe stitches secured with an antique brass snap button.',
    features: [
      'Soft yet durable cotton/acrylic blend yarn construction',
      'Fold-over flap secured with an antique-finish metal snap button',
      'Ultra-lightweight profile in single, double, or tri-card bi-fold capacities',
    ],
    perfectFor: [
      'Credit cards, cash & transit passes',
      'Coins & wireless earbuds',
      'Students, commuters & minimalist carry',
    ],
    sizeDetail: 'Compact pocket-sized mini wallet',
    handmadeCare:
      'Meticulously hand-crocheted in small batches for organized everyday minimalism.',
    variants: [
      { id: 'single-card', label: 'Single Card', price: 10 },
      { id: 'two-cards', label: '2 Cards', price: 15 },
      { id: 'three-bifold', label: '3 Cards Bi-Fold', price: 20 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/2BF5EEDC-2CBE-4D91-8296-37DCE6B7C79D.jpg?v=1763423417&width=1200',
  },
  // 28
  {
    id: 'crocheted-daisy-bag-charm-keychain',
    name: 'Crocheted Daisy Bag Charm | Keychain',
    priceLabel: '$10.00',
    basePrice: 10,
    category: 'Crochet & Accessories',
    materialHighlight: '3 Textured Daisies • Gold Centers',
    dimensions: '3-daisy charm chain',
    materials: 'Soft combed yarn, silver key ring + swivel lobster clasp',
    studioBlend: true,
    description:
      'Brighten everyday totes, backpacks, and keys with a trio of puffy cream-and-white hand-crocheted daisies dotted with sunlit golden centers.',
    features: [
      '3 linked hand-crocheted cream and white daisies with warm gold centers',
      'Dual durable silver key ring and swivel lobster clasp hardware',
      'Soft sculptural floral relief resists scratches inside bags',
    ],
    perfectFor: [
      'Keys & everyday totes',
      'Purses, backpacks & diaper bags',
      'Sweet small handmade gifts',
    ],
    sizeDetail: '3-daisy hanging charm chain (~5.5")',
    handmadeCare:
      '100% hand-crocheted (pattern by Hobbi CROCHET); subtle handmade stitch variations make each charm unique.',
    variants: [{ id: 'standard', label: 'Standard', price: 10 }],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/8589B71D-36B1-4C06-B8FF-02FDD7207044.png?v=1786755785&width=1200',
  },
  // 29
  {
    id: 'crocheted-earrings',
    name: 'Crocheted Earrings',
    priceLabel: '$15.00',
    basePrice: 15,
    category: 'Crochet & Accessories',
    materialHighlight: 'Featherweight Yarn Drop & Heart',
    dimensions: 'Lightweight drop & heart styles',
    materials: 'Fine mercerized cotton yarn, silver & gold earring hardware',
    description:
      'Statement texture without heavy earlobes — these featherlight hand-crocheted heart, jasmine round, and teardrop silhouettes add effortless craft elegance from morning coffee to dinner out.',
    features: [
      'Feather-light hand-crocheted yarn drop, jasmine round & heart silhouettes',
      'Barely-there weight for comfortable all-day wear',
      'Offered in radiant silver and warm gold jewelry findings',
    ],
    perfectFor: [
      'Everyday artistic texture',
      'Casual & date-night outfits',
      'Thoughtful boutique gifting',
    ],
    sizeDetail: 'Lightweight drop & heart styles (approx. 1.75"–2.25")',
    handmadeCare:
      'Handmade with care in fine crochet thread — no two pairs are exactly identical.',
    variants: [
      { id: 'red-heart-silver', label: 'Red Heart / Silver', price: 15 },
      { id: 'pink-heart-silver', label: 'Pink Heart / Silver', price: 15 },
      { id: 'black-silver-drop', label: 'Black Silver Drop', price: 15 },
      { id: 'red-heart-gold', label: 'Red Heart / Gold', price: 15 },
      { id: 'gold-jasmine', label: 'Gold Jasmine Rounds', price: 15 },
      { id: 'pink-drop', label: 'Shades of Pink Drop', price: 15 },
      { id: 'gold-wings', label: 'Gold Wings', price: 15 },
    ],
    videos: [
      {
        label: 'Video',
        mp4: 'https://hennessiehandcrafted.myshopify.com/cdn/shop/videos/c/vp/b59b96bad640491183565e054b8d4c1e/b59b96bad640491183565e054b8d4c1e.HD-1080p-7.2Mbps-70979677.mp4?v=0',
        poster:
          'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/preview_images/b59b96bad640491183565e054b8d4c1e.thumbnail.0000000000_2048x.jpg?v=1770343177',
      },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/6D5A47E0-F7C1-4A74-8147-4ECC11C3DE2E.jpg?v=1770343185&width=1200',
  },
  // 30
  {
    id: 'crocheted-hairbow',
    name: 'Crocheted Hairbow',
    priceLabel: '$10.00 – $13.00',
    basePrice: 10,
    category: 'Crochet & Accessories',
    materialHighlight: 'Soft Cotton Yarn • Clip or Tie',
    dimensions: '4"–6" wide (Small or Large)',
    materials: 'Soft 100% cotton yarn, strong hair elastic or alligator clip',
    studioBlend: true,
    description:
      'Soft sculptural cotton yarn bows in solids, ombrés, stripes, and seasonal colors designed for gentle, snag-free hold on fine or thick hair.',
    features: [
      'Crocheted in soft cotton yarn across solid, ombré, striped & seasonal styles',
      'Snag-free yarn texture for comfortable all-day wear',
      'Choose either a sturdy alligator clip or strong ponytail hair tie',
    ],
    perfectFor: [
      'Kids & adults',
      'Milestone & school portraits',
      'Holidays, birthdays & stockings',
    ],
    sizeDetail: '4"–6" wide (Small or Large silhouette)',
    handmadeCare:
      'Handcrafted with charming textured yarn accents for heirloom softness.',
    variants: [
      { id: 'small-clip-tie', label: 'Small (Alligator Clip or Hair Tie)', price: 10 },
      { id: 'large-clip-tie', label: 'Large (Alligator Clip or Hair Tie)', price: 13 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/8D72D204-8CAA-4006-B152-C907DCF6592F.png?v=1763421118&width=1200',
  },
  // 31
  {
    id: 'crocheted-lanyard',
    name: 'Crocheted Lanyard',
    priceLabel: '$17.00',
    basePrice: 17,
    category: 'Crochet & Accessories',
    materialHighlight: 'Cotton/Acrylic Yarn • 9 Colors',
    dimensions: 'Approx. 18"–20" laid flat (excluding hardware)',
    materials: 'Soft scratch-free cotton/acrylic yarn, metal swivel lobster clasp',
    studioBlend: true,
    description:
      'Trade scratchy synthetic ribbons for a plush, flat-stitched cotton/acrylic yarn lanyard built to carry ID badges, keys, or whistles comfortably through long shifts.',
    features: [
      'Soft, scratch-free cotton/acrylic blend yarn in a sturdy flat neck-friendly stitch',
      'Finished with a durable silver swivel lobster clasp',
      'Curated across 9 signature solids and two-tone striped palettes',
    ],
    perfectFor: [
      'Teachers & school staff',
      'Nurses & healthcare pros',
      'Office teams, students & group appreciation gifts',
    ],
    sizeDetail: 'Approx. 18"–20" laid flat (excluding metal clasp)',
    handmadeCare:
      'Featherweight & non-irritating for full workdays; adapted from Briana K Designs & Nordic Yarn Art patterns.',
    variants: [
      { id: 'green', label: 'Green', price: 17 },
      { id: 'teal', label: 'Teal', price: 17 },
      { id: 'turquoise', label: 'Turquoise', price: 17 },
      { id: 'pink', label: 'Pink', price: 17 },
      { id: 'pink-white-trim', label: 'Pink w/ White Trim', price: 17 },
      { id: 'orange-white', label: 'Orange & White', price: 17 },
      { id: 'lavender-white', label: 'Lavender & White', price: 17 },
      { id: 'purple-pink', label: 'Purple & Pink', price: 17 },
      { id: 'light-blue', label: 'Light Blue', price: 17 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20260814_151051.png?v=1786736269&width=1200',
  },
  // 32
  {
    id: 'crocheted-trivet',
    name: 'Crocheted Trivet',
    priceLabel: '$15.00',
    basePrice: 15,
    category: 'Crochet & Accessories',
    materialHighlight: '100% Heat-Resistant Cotton Yarn',
    dimensions: 'Approx. 6" × 6"',
    materials: 'Thick 100% durable cotton yarn, dense bean/moss thermal stitch, wood ring',
    studioBlend: true,
    description:
      'Dense, squishy bean-and-moss stitch layers trap heat cleanly so hot dutch ovens and ceramic baking dishes rest safely on quartz, butcher-block, or wood tables.',
    features: [
      '100% durable, naturally heat-resistant cotton yarn (zero synthetic melt risk)',
      'Extra-dense textured bean & moss thermal stitch',
      'Dual-purpose trivet & potholder finished with a wooden hanging ring/loop',
    ],
    perfectFor: [
      'Protecting kitchen counters & dining tabletops',
      'Housewarming gift baskets',
      'Newlywed & host gifts',
    ],
    sizeDetail: 'Approx. 6" × 6" thick thermal square',
    handmadeCare:
      'Machine wash cold/warm with like colors; tumble dry low or lay flat to air dry.',
    variants: [
      { id: 'beige', label: 'Beige', price: 15 },
      { id: 'light-blue', label: 'Light Blue', price: 15 },
      { id: 'light-pink', label: 'Light Pink', price: 15 },
      { id: 'cream', label: 'Cream', price: 15 },
      { id: 'multi-red-trim', label: 'Multicolored w/ Red Trim', price: 15 },
      { id: 'multicolored', label: 'Multicolored', price: 15 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/2904FC68-09E4-4978-B86F-BF61541D7045.png?v=1768183972&width=1200',
  },
  // 33
  {
    id: 'crocheted-wall-plant-hanger',
    name: 'Crocheted Wall Plant Hanger',
    priceLabel: '$14.00 – $18.00',
    basePrice: 14,
    category: 'Crochet & Accessories',
    materialHighlight: 'Boho Cotton & Wood Hanging Ring',
    dimensions: 'Wall-hanging pocket',
    materials: 'Textured cotton/acrylic yarn, natural wooden hanging ring',
    studioBlend: true,
    description:
      'Turn sunlit blank walls into living botanical vignettes with these bohemian wall-mounted crochet pockets crowned by smooth natural wood hanging rings.',
    features: [
      'Tactile boho crochet wall pocket in sculptural teardrop & envelope weaves',
      'Integrated smooth natural wooden hanging ring',
      'Cradles petite trailing vines, air plants, dried botanicals & glass propagation jars',
    ],
    perfectFor: [
      'Small potted plants & herbs',
      'Faux trailing greenery',
      'Glass water propagation jars',
    ],
    sizeDetail: 'Wall-hanging pocket (~14" drop; plant & pot not included)',
    handmadeCare:
      'Handcrafted with soft, strong yarn for crisp bohemian wall texture; spot clean gently.',
    variants: [
      { id: 'aqua-teardrop', label: 'Aqua Teardrop', price: 14 },
      { id: 'teal-envelope', label: 'Teal Envelope', price: 14 },
      { id: 'multi-teardrop', label: 'Multicolored Teardrop', price: 18 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/7F98F297-EC7A-4E6B-B5E6-67C5B47AD894.png?v=1792607290&width=1200',
  },
  // 34
  {
    id: 'crocheted-wristlet',
    name: 'Crocheted Wristlet',
    priceLabel: '$12.00',
    basePrice: 12,
    category: 'Crochet & Accessories',
    materialHighlight: 'Chunky Yarn Strap • Keyring Clasp',
    dimensions: 'Approx. 5"–6" laid flat (excluding hardware)',
    materials: 'Chunky soft dense yarn, heavy metal swivel lobster clasp',
    studioBlend: true,
    description:
      'Keep your hands free while unloading groceries or walking the dog — a thick, plush crochet wrist loop that makes keys unmistakable inside deep tote bags.',
    features: [
      'Chunky soft dense crochet wristlet loop slides comfortably onto any wrist',
      'Reliable heavy-duty metal swivel lobster clasp keeps keys secure',
      'High-visibility tactile strap makes digging through totes effortless',
    ],
    perfectFor: [
      'Hands-free errands & walks',
      'Quick key spotting in bags',
      'Stocking stuffers & party favors',
    ],
    sizeDetail: 'Approx. 5"–6" laid flat (excluding metal clasp)',
    handmadeCare:
      'Handcrafted in vibrant & neutral yarns tested for everyday durability.',
    variants: [
      { id: 'light-blue', label: 'Light Blue', price: 12 },
      { id: 'beige-1-3', label: 'Beige (Styles 1–3)', price: 12 },
      { id: 'pink', label: 'Pink', price: 12 },
      { id: 'white-pink-trim', label: 'White w/ Pink Trim', price: 12 },
      { id: 'blue-style-2', label: 'Blue Style 2', price: 12 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20260814_152211.png?v=1786735819&width=1200',
  },
  // 35
  {
    id: 'scented-crocheted-pumpkins',
    name: 'Scented Crocheted Pumpkins',
    priceLabel: '$15.00 – $20.00',
    basePrice: 15,
    category: 'Crochet & Accessories',
    materialHighlight: 'Cinnamon-Scented • Real Spice Stem',
    dimensions: 'Small ($15) or Large ($20)',
    materials: 'Soft chunky yarn, cinnamon-scented rice fill, real cinnamon stick stem',
    studioBlend: true,
    description:
      'Cozy autumn texture meets subtle fall spice — hand-crocheted heritage pumpkins weighted with cinnamon-scented rice and topped with real fragrant cinnamon stick stems.',
    features: [
      'Soft hand-crocheted yarn stuffed with warm cinnamon-scented rice',
      'Topped with an authentic cinnamon stick stem tied cleanly with rustic twine',
      'Offered across Granny Square, Candy Corn, Plaid & Neutral palettes — reusable year after year',
    ],
    perfectFor: [
      'Farmhouse fall porch & shelf displays',
      'Thanksgiving centerpieces & tiered trays',
      'Mantels & autumn teacher gifts',
    ],
    sizeDetail: 'Small (~4" diameter) or Large (~5.5" diameter)',
    handmadeCare:
      'Subtle natural variations in yarn color and texture make each heirloom pumpkin one-of-a-kind.',
    variants: [
      { id: 'small', label: 'Small (Granny Square / Candy Corn / Plaid / Neutrals)', price: 15 },
      { id: 'large', label: 'Large (Granny Square / Candy Corn / Plaid / Neutrals)', price: 20 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/Photoroom_20260814_151833.png?v=1786736571&width=1200',
  },

  // 36
  {
    id: 'hennessie-handcrafted-gift-card',
    name: 'Hennessie Handcrafted Gift Card',
    priceLabel: '$10.00 – $100.00',
    basePrice: 25,
    category: 'Gift Cards',
    materialHighlight: 'Instant Digital Delivery • No Expiry',
    dimensions: 'Digital e-Gift Card',
    materials: 'Instant email delivery voucher with unique redemption code',
    studioBlend: true,
    description:
      'Let someone special commission their own custom pet portrait doormat, choose their favorite simmer blend, or pick out coastal shell keepsakes at their own pace.',
    features: [
      'Instant digital delivery directly to email with unique redemption code',
      'Valid both online and at local Maryland studio pop-up markets',
      'Zero expiration date and no hidden maintenance fees',
    ],
    perfectFor: [
      'Handmade home decor lovers',
      'Instant last-minute gifting',
      'Housewarmings, birthdays & custom commissions',
    ],
    sizeDetail: 'Digital e-Gift Card ($10, $25, $50, or $100)',
    handmadeCare:
      'Redeemable across every Hennessie Handcrafted collection and custom studio commission.',
    variants: [
      { id: '10', label: '$10', price: 10 },
      { id: '25', label: '$25', price: 25 },
      { id: '50', label: '$50', price: 50 },
      { id: '100', label: '$100', price: 100 },
    ],
    mainImage:
      'https://hennessiehandcrafted.myshopify.com/cdn/shop/files/HHbusinesscards_1.png?v=1794273537&width=1200',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Hannah Caldwell',
    location: 'Wilde Lake, Columbia MD',
    purchasedItem: 'Custom Pet Portrait Doormat',
    quote:
      'I sent a phone picture of our rescue pup Barnaby and received a digital proof the very next evening. Seeing his floppy ears greet guests on our porch makes me smile every single day.',
  },
  {
    id: 'rev-2',
    author: 'Marcus & Priya Patel',
    location: 'Ellicott City, MD',
    purchasedItem: 'Wooden Hoop Pocket Wreath & Soy Candle',
    quote:
      'Picked up our housewarming gift order in Columbia less than 24 hours after ordering. The crocheted blooms, greenery, and warm candle scent looked straight out of a design magazine.',
  },
  {
    id: 'rev-3',
    author: 'Claire Brennan',
    location: 'Maple Lawn, Fulton MD',
    purchasedItem: 'Painted Teacher Door Sign & Crocheted Lanyards',
    quote:
      'Ordered three matching crocheted lanyards and a custom classroom sign for teacher appreciation week. Every stitch was tight and neat, and the packaging was completely gift-ready.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do custom pet portrait doormats and painted banners work?',
    answer:
      'After placing your order or submitting a custom request, simply email 1–3 clear, well-lit photos of your pet (along with any lettering or collar details) to henncrafts@gmail.com. Within 48 hours, we send back a digital mock-up illustration for you to review. We never start painting until you approve every detail.',
  },
  {
    id: 'faq-2',
    question: 'How does 24-hour local pickup in Columbia, MD work?',
    answer:
      'Ready-to-ship wreaths, candles, simmer scents, shell dishes, and crochet gifts are packed and ready for local pickup near Columbia, MD 21045 within 24 hours. Select "Columbia Pickup" at checkout or in your custom order form and we will email your pickup window once ready.',
  },
  {
    id: 'faq-3',
    question: 'What is the turnaround time for custom gifts and signs?',
    answer:
      'Custom pet portrait doormats, hand-painted banners, and teacher door signs take 5–7 business days from digital proof approval so paint and protective sealants can cure properly. Need a rush gift for a closing, birthday, or holiday? Include your event date in your request notes and we will do our best to accommodate.',
  },
  {
    id: 'faq-4',
    question: 'How should I care for my coir doormat, simmer scents, and wreaths?',
    answer:
      'Coco coir doormats are finished with a waterproof protective seal; keep them on a covered porch out of standing rain and shake gently to clean. Simmer Scents can be reused up to 3 times by storing the cooled blend in the refrigerator between uses. Handmade wreaths thrive indoors or on sheltered storm-door porches away from direct afternoon sun.',
  },
];
