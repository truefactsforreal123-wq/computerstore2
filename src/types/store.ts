export type CategoryId =
  | "desktops"
  | "laptops"
  | "components"
  | "monitors"
  | "peripherals"
  | "networking";

export type StockStatus = "available" | "low" | "out";

export interface Category {
  id: CategoryId;
  name: string;
  eyebrow: string;
  description: string;
  image: string;
}

export interface ProductVariant {
  label: string;
  values: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: CategoryId;
  categoryLabel: string;
  brand: string;
  price: number;
  oldPrice?: number;
  image: string;
  gallery: string[];
  badge?: string;
  rating: number;
  reviewCount: number;
  stock: StockStatus;
  stockCount: number;
  summary: string;
  description: string;
  highlights: string[];
  specs: Record<string, string>;
  variants?: ProductVariant[];
  featured?: boolean;
  newArrival?: boolean;
}

export interface CartLine {
  productId: string;
  quantity: number;
}
