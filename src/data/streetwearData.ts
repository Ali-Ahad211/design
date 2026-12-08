import { Product, OutfitHero } from '../types';

export const HERO_OUTFITS: OutfitHero[] = [
  {
    id: 'outfit-01',
    title: 'ARCH-01 OVERSIZED HOODIE',
    subheading: 'SCULPTURAL HEAVYWEIGHT FLEECE',
    category: 'STREETWEAR ARMOR',
    price: 340,
    image: '/src/assets/images/hero_model_black_hoodie_1796729105987.jpg',
    tagline: 'Defying ordinary geometry through structural cotton and cowl proportions.',
    specs: {
      weight: '620 GSM',
      silhouette: 'Extruded Drop-Shoulder',
      dropNumber: 'DROP 01 // A-01',
      thermalRating: 'Sub-Zero Shield'
    },
    colorTheme: '#0E0E10'
  },
  {
    id: 'outfit-02',
    title: 'TITAN QUILTED PUFFER JACKET',
    subheading: 'HIGH-CHAMBER THERMAL DOWN',
    category: 'TECHNICAL PUFFER',
    price: 680,
    image: '/src/assets/images/hero_model_puffer_jacket_1796729104631.jpg',
    tagline: 'Architectural baffles filled with 850-fill sustainable white goose down.',
    specs: {
      weight: '850 FP Down',
      silhouette: 'Sculpted Baffle Cocoon',
      dropNumber: 'DROP 01 // P-04',
      thermalRating: '-25°C Rated'
    },
    colorTheme: '#151518'
  },
  {
    id: 'outfit-03',
    title: 'KINETIC TACTICAL TRENCH',
    subheading: 'BALLISTIC MODULAR SHELL',
    category: 'WINTER OUTERWEAR',
    price: 750,
    image: '/src/assets/images/hero_model_technical_outerwear_1796729104912.jpg',
    tagline: 'Waterproof 3-layer Cordura laminate with integrated load-bearing sling.',
    specs: {
      weight: '3-Layer Laminate',
      silhouette: 'Extended Modular Line',
      dropNumber: 'DROP 01 // T-02',
      thermalRating: 'Weatherproof Shield'
    },
    colorTheme: '#111215'
  },
  {
    id: 'outfit-04',
    title: 'MONOLITH ASH HOODIE',
    subheading: 'VINTAGE MINERAL-WASHED HEAVY TERRY',
    category: 'STREETWEAR ARMOR',
    price: 360,
    image: '/src/assets/images/lookbook_editorial_motion_1796729106208.jpg',
    tagline: 'Individual acid-washed Japanese cotton with double-reinforced gussets.',
    specs: {
      weight: '580 GSM',
      silhouette: 'Boxy Silhouette',
      dropNumber: 'DROP 01 // M-07',
      thermalRating: 'Midweight Fleece'
    },
    colorTheme: '#222327'
  },
  {
    id: 'outfit-05',
    title: 'CHRONO BRUTALIST OVERCOAT',
    subheading: 'HEAVY MELTON WOOL & NYLON',
    category: 'WINTER OUTERWEAR',
    price: 820,
    image: '/src/assets/images/editorial_brand_story_duo_1796729106827.jpg',
    tagline: 'Severe angular lapels inspired by brutalist architecture and winter armor.',
    specs: {
      weight: '820 GSM Melton Wool',
      silhouette: 'Angular Tailored Stance',
      dropNumber: 'DROP 01 // C-09',
      thermalRating: 'Extreme Cold'
    },
    colorTheme: '#17171A'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    name: 'ARCH-01 OVERSIZED HOODIE',
    subtitle: 'Sculptural Heavyweight Fleece',
    category: 'Hoodie',
    gender: 'Unisex',
    price: 340,
    description: 'Constructed from custom-developed 620 GSM Japanese looped cotton fleece. Features an architectural high cowl neck, dropped shoulders with articulated sleeve pleats, and double-layered ribbed hems designed to maintain its structured silhouette without sagging.',
    editorialQuote: 'A monolithic garment that treats negative space as structural defense.',
    images: {
      primary: '/src/assets/images/hero_model_black_hoodie_1796729105987.jpg',
      secondary: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg',
      macroDetail: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg'
    },
    colors: [
      { name: 'Obsidian Black', hex: '#111113', code: 'BLK-01' },
      { name: 'Concrete Gray', hex: '#636569', code: 'GRY-02' },
      { name: 'Bone White', hex: '#E5E4E2', code: 'WHT-03' },
      { name: 'Dark Charcoal', hex: '#26272B', code: 'CHR-04' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    isFeatured: true,
    isNewArrival: false,
    dropCode: 'DROP 01 / PIECE 01',
    specs: {
      fabricWeight: '620 GSM Heavyweight Terry',
      composition: '100% Organic Looped Cotton',
      silhouette: 'Architectural Drop Shoulder',
      hardware: 'Matte Gunmetal Aglets',
      origin: 'Kojima, Japan'
    }
  },
  {
    id: 'prod-02',
    name: 'TITAN QUILTED DOWN PUFFER',
    subtitle: 'Architectural Thermal Armor',
    category: 'Puffer Jacket',
    gender: 'Unisex',
    price: 680,
    originalPrice: 750,
    description: 'Engineered for sub-zero urban expeditions. 850-fill power ethically sourced white goose down encased in high-density ballistic micro-ripstop nylon with water-repellent DWR coating. Features oversized high-stand storm collar and magnetic closures.',
    editorialQuote: 'Built with the density of medieval breastplates and the weight of a cloud.',
    images: {
      primary: '/src/assets/images/hero_model_puffer_jacket_1796729104631.jpg',
      secondary: '/src/assets/images/hero_model_technical_outerwear_1796729104912.jpg',
      macroDetail: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg'
    },
    colors: [
      { name: 'Obsidian Black', hex: '#111113', code: 'BLK-01' },
      { name: 'Titanium Silver', hex: '#7A7D82', code: 'SLV-02' },
      { name: 'Dark Charcoal', hex: '#26272B', code: 'CHR-04' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    inStock: true,
    isFeatured: true,
    isNewArrival: true,
    dropCode: 'DROP 01 / PIECE 02',
    specs: {
      fabricWeight: '850 Fill-Power Goose Down',
      composition: '100% Recycled Technical Ripstop',
      silhouette: 'Sculpted Cocoon Fit',
      hardware: 'Fidlock Magnetic Snaps + RiRi 2-Way Zip',
      origin: 'Milan, Italy'
    }
  },
  {
    id: 'prod-03',
    name: 'KINETIC MODULAR TRENCH',
    subtitle: 'Ballistic Harness Storm Shell',
    category: 'Technical Outerwear',
    gender: 'Unisex',
    price: 750,
    description: 'A 3-layer laminated waterproof tactical coat with removable internal webbing harness and quick-release sternum buckles. Waterproof taped seams, dual articulated arm gussets, and six concealed micro-fleece storage chambers.',
    editorialQuote: 'A surgical union of military functionality and high-fashion proportions.',
    images: {
      primary: '/src/assets/images/hero_model_technical_outerwear_1796729104912.jpg',
      secondary: '/src/assets/images/hero_model_black_hoodie_1796729105987.jpg',
      macroDetail: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg'
    },
    colors: [
      { name: 'Obsidian Black', hex: '#111113', code: 'BLK-01' },
      { name: 'Slate Gray', hex: '#4A4D52', code: 'SLT-03' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    isFeatured: true,
    isNewArrival: false,
    dropCode: 'DROP 01 / PIECE 03',
    specs: {
      fabricWeight: '3-Layer Cordura 500D Membrane',
      composition: 'Waterproof Breathable Polymer',
      silhouette: 'Extended Geometric Line',
      hardware: 'AustriAlpin Cobra Buckles',
      origin: 'Tokyo, Japan'
    }
  },
  {
    id: 'prod-04',
    name: 'CHRONO WIDE-LEG UTILITY PANT',
    subtitle: 'Double-Pleated Technical Trouser',
    category: 'Pants',
    gender: 'Unisex',
    price: 380,
    description: 'Tailored with dramatic volume and sharp front pleats, these trousers feature articulated knee darts and adjustable bungee cinch hems to transition between flared and tapered silhouettes. Crafted in weather-resistant Japanese wool-blend twill.',
    editorialQuote: 'Grounding the oversized upper silhouette with razor-sharp drape.',
    images: {
      primary: '/src/assets/images/lookbook_editorial_motion_1796729106208.jpg',
      secondary: '/src/assets/images/editorial_brand_story_duo_1796729106827.jpg',
      macroDetail: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg'
    },
    colors: [
      { name: 'Obsidian Black', hex: '#111113', code: 'BLK-01' },
      { name: 'Dark Charcoal', hex: '#26272B', code: 'CHR-04' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    inStock: true,
    isFeatured: true,
    isNewArrival: true,
    dropCode: 'DROP 01 / PIECE 04',
    specs: {
      fabricWeight: '420 GSM Wool-Poly Twill',
      composition: '65% Virgin Wool, 35% Technical Nylon',
      silhouette: 'Wide-Leg Architectural Drape',
      hardware: 'German Elastic Hem Bungees',
      origin: 'Kyoto, Japan'
    }
  },
  {
    id: 'prod-05',
    name: 'MONOLITH HEAVYWEIGHT CREW',
    subtitle: 'Raw-Edge Boxy Sweater',
    category: 'Knitwear',
    gender: 'Unisex',
    price: 260,
    description: 'Pre-shrunk 500 GSM loopback French terry with double-stitched dropped shoulders and a structured ribbed neckline. Raw reverse-stitched seam details run down the dorsal spine for subtle brutalist character.',
    editorialQuote: 'Subtle engineering that reveals itself through years of wear.',
    images: {
      primary: '/src/assets/images/hero_model_black_hoodie_1796729105987.jpg',
      secondary: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg',
      macroDetail: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg'
    },
    colors: [
      { name: 'Obsidian Black', hex: '#111113', code: 'BLK-01' },
      { name: 'Concrete Gray', hex: '#636569', code: 'GRY-02' },
      { name: 'Bone White', hex: '#E5E4E2', code: 'WHT-03' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    isFeatured: true,
    isNewArrival: true,
    dropCode: 'DROP 01 / PIECE 05',
    specs: {
      fabricWeight: '500 GSM Heavy Loopback',
      composition: '100% GOTS Certified Cotton',
      silhouette: 'Square Boxy Cut',
      hardware: 'Tonal Matte Embossed Badge',
      origin: 'Porto, Portugal'
    }
  },
  {
    id: 'prod-06',
    name: 'STRATA TACTICAL VEST',
    subtitle: 'Modular Molle Shell Harness',
    category: 'Technical Outerwear',
    gender: 'Unisex',
    price: 420,
    description: 'Designed as an armor layering piece over hoodies and parkas. Features laser-cut hypalon webbing, four quick-access magnetized cargo bellows, and dual hydration bladder clips.',
    editorialQuote: 'Transform any basic layer into impenetrable utility armor.',
    images: {
      primary: '/src/assets/images/hero_model_technical_outerwear_1796729104912.jpg',
      secondary: '/src/assets/images/hero_model_puffer_jacket_1796729104631.jpg',
      macroDetail: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg'
    },
    colors: [
      { name: 'Obsidian Black', hex: '#111113', code: 'BLK-01' },
      { name: 'Charcoal Gray', hex: '#26272B', code: 'CHR-04' }
    ],
    sizes: ['S', 'M', 'L'],
    inStock: true,
    isFeatured: true,
    isNewArrival: true,
    dropCode: 'DROP 01 / PIECE 06',
    specs: {
      fabricWeight: 'Cordura 1000D Ballistic Nylon',
      composition: '100% High-Tenacity Polyamide',
      silhouette: 'Cropped Armor Rig',
      hardware: 'ITW Nexus Fasteners',
      origin: 'Berlin, Germany'
    }
  }
];

export const CRAFTSMANSHIP_PILLARS = [
  {
    number: '01',
    title: 'PREMIUM MATERIALS',
    subtitle: 'Tactile Longevity & Weight',
    description: 'We develop custom 600+ GSM heavyweight loopback fleece in Kojima, Japan and ballistic micro-ripstop textiles in Como, Italy. Every thread is spun for generational resistance against the winter cold.',
    specs: ['620 GSM Organic Cotton', '850-Fill White Goose Down', 'Cordura 3-Layer Laminate'],
    image: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg'
  },
  {
    number: '02',
    title: 'STRUCTURED SILHOUETTES',
    subtitle: 'Architectural Negative Space',
    description: 'Unlike standard streetwear that drapes passively, our silhouettes are cut with mathematical volume: extruded cowl hoods, double-gusset armholes, and internal tension ribs that maintain architectural form in motion.',
    specs: ['Volumetric Cowl Architecture', 'Articulated Drop Sleeves', 'Self-Supporting Structure'],
    image: '/src/assets/images/lookbook_editorial_motion_1796729106208.jpg'
  },
  {
    number: '03',
    title: 'FUNCTIONAL DESIGN',
    subtitle: 'Defensive Engineering',
    description: 'Equipped with Swiss RiRi two-way zippers, magnetic Fidlock quick-snaps, concealed microfleece hand-warmer chambers, and detachable load-bearing shoulder slings for hands-free transport.',
    specs: ['RiRi Matte Hardware', 'Fidlock Magnetic Latches', 'Fully Taped Seams'],
    image: '/src/assets/images/hero_model_technical_outerwear_1796729104912.jpg'
  }
];

export const LOOKBOOK_ITEMS = [
  {
    id: 'look-01',
    title: 'COLD BRUTALISM // FRAME 01',
    caption: 'ARCH-01 Hoodie layered under TITAN Down Armor.',
    image: '/src/assets/images/hero_model_black_hoodie_1796729105987.jpg',
    layout: 'tall',
    location: 'BERLIN // 52.5200° N'
  },
  {
    id: 'look-02',
    title: 'MOTION IN NEGATIVE SPACE // FRAME 02',
    caption: 'CHRONO Wide-Leg Pant with dynamic kinetic drape.',
    image: '/src/assets/images/lookbook_editorial_motion_1796729106208.jpg',
    layout: 'wide',
    location: 'TOKYO // 35.6764° N'
  },
  {
    id: 'look-03',
    title: 'CONCRETE SANCTUARY // FRAME 03',
    caption: 'Two models in architectural winter armor and tailored overcoats.',
    image: '/src/assets/images/editorial_brand_story_duo_1796729106827.jpg',
    layout: 'panoramic',
    location: 'REYKJAVIK // 64.1466° N'
  },
  {
    id: 'look-04',
    title: 'BALLISTIC TACTILITY // FRAME 04',
    caption: 'KINETIC Modular Trench with weatherproof cordura harness.',
    image: '/src/assets/images/hero_model_technical_outerwear_1796729104912.jpg',
    layout: 'tall',
    location: 'MILAN // 45.4642° N'
  },
  {
    id: 'look-05',
    title: 'STRUCTURAL QUILTING // FRAME 05',
    caption: 'Close macro view of our 850-fill diamond baffle architecture.',
    image: '/src/assets/images/craftsmanship_textile_macro_1796729105571.jpg',
    layout: 'square',
    location: 'KOJIMA // 34.4667° N'
  }
];
