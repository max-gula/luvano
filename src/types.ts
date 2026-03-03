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

export interface Upgrade {
  id: string;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  exclusiveTo?: PergolaRange[];
}

export type ViewState = 'home' | 'ranges' | 'upgrades' | 'process' | 'projects' | 'enquire' | 'contact' | 'configurator' | 'privacy' | 'terms';
