export type ProductColor = {
  name: string;
  hex: string;
  code: string;
};

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: 'Hoodie' | 'Puffer Jacket' | 'Technical Outerwear' | 'Knitwear' | 'Pants' | 'Accessory';
  gender: 'Unisex' | 'Male' | 'Female';
  price: number;
  originalPrice?: number;
  description: string;
  editorialQuote: string;
  images: {
    primary: string;
    secondary: string;
    macroDetail: string;
  };
  colors: ProductColor[];
  sizes: ('XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL')[];
  inStock: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  dropCode: string; // e.g. "DROP-01 / ARMOR"
  specs: {
    fabricWeight: string; // e.g. "600 GSM Japanese French Terry"
    composition: string; // e.g. "100% Organic Looped Cotton"
    silhouette: string; // e.g. "Oversized Boxy Silhouette"
    hardware: string; // e.g. "Custom Matte Gunmetal RiRi Zips"
    origin: string; // e.g. "Crafted in Kojima, Japan"
  };
}

export interface CartItem {
  id: string; // generated unique key for item + color + size
  product: Product;
  selectedColor: ProductColor;
  selectedSize: string;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
  addedAt: number;
}

export interface OutfitHero {
  id: string;
  title: string;
  subheading: string;
  category: string;
  price: number;
  image: string;
  tagline: string;
  specs: {
    weight: string;
    silhouette: string;
    dropNumber: string;
    thermalRating: string;
  };
  colorTheme: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  message?: string;
}
