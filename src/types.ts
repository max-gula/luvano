export type PergolaRange = 'Santorini' | 'Amalfi' | 'Monaco';

export interface ProductSize {
  dimensions: string;
  price: number;
  permitRequired?: boolean;
}

export interface PergolaModel {
  id: PergolaRange;
  name: string;
  tagline: string;
  description: string;
  height: string;
  features: string[];
  colors: string[];
  sizes: ProductSize[];
  position: string;
  imageUrl?: string;
}

export interface UpgradeSize {
  dimensions: string;
  price: number;
}

export interface Upgrade {
  id: string;
  name: string;
  description?: string;
  imageUrl?: string;
  price?: number; // Base price or fallback
  modelPricing?: {
    [key in PergolaRange]?: {
      sizes: UpgradeSize[];
      notCompatible?: boolean;
    }
  };
  exclusiveTo?: PergolaRange[];
}

export interface CartUpgrade {
  id: string;
  sizeIdx: number;
  quantity: number;
}

export type ViewState = 'home' | 'ranges' | 'upgrades' | 'process' | 'projects' | 'enquire' | 'contact' | 'configurator' | 'privacy' | 'terms' | 'warranty' | 'cart' | 'selection';
