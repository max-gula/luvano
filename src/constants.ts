import { PergolaModel, Upgrade } from './types';

export const PERGOLA_MODELS: PergolaModel[] = [
  {
    id: 'Santorini',
    name: 'Santorini Range',
    tagline: 'Refined Entry System',
    description: 'A sophisticated manual louver system designed for those who appreciate architectural simplicity and engineering excellence.',
    height: '2.5m',
    features: ['Manual louvers', 'No integrated lighting', 'Engineered aluminium'],
    colors: ['White', 'Black', 'Monument'],
    position: 'Refined entry system for modern homes.',
    sizes: [
      { dimensions: '3x3', price: 4099 },
      { dimensions: '3x4', price: 5990 },
      { dimensions: '6x3', price: 8750 },
    ],
    imageUrl: 'https://i.postimg.cc/Qx9TQbMb/88fc7033-afc8-4f09-97f5-6487f5cfadaf.png',
  },
  {
    id: 'Amalfi',
    name: 'Amalfi Range',
    tagline: 'The Smart System',
    description: 'Our most popular architectural solution, featuring fully motorised louvers and integrated smart sensors for effortless outdoor living.',
    height: '2.5m',
    features: [
      'Motorised louvers',
      'LED gutter lighting',
      'Integrated rain sensor',
      'App and remote capability',
    ],
    colors: ['White', 'Black', 'Monument'],
    position: 'The most popular option for versatile outdoor living.',
    sizes: [
      { dimensions: '3x3', price: 5789 },
      { dimensions: '3x4', price: 7105 },
      { dimensions: '6x3', price: 10990 },
      { dimensions: '6x4', price: 13850 },
    ],
    imageUrl: 'https://i.postimg.cc/hGgcGSwg/26a01e7b-bec7-4de4-a304-e09517178b8c.png',
  },
  {
    id: 'Monaco',
    name: 'Monaco Range',
    tagline: 'Architectural Outdoor System',
    description: 'The pinnacle of outdoor engineering. A grand 2.7m height with integrated louver lighting, designed to be a seamless extension of your home.',
    height: '2.7m',
    features: [
      'Motorised louvers',
      'Integrated LED in louvers',
      'Integrated rain sensor',
      'App and remote capability',
    ],
    colors: ['White', 'Black', 'Monument'],
    position: 'The ultimate architectural outdoor system.',
    sizes: [
      { dimensions: '3x3', price: 7999 },
      { dimensions: '3x4', price: 10990 },
      { dimensions: '6x3', price: 16975 },
      { dimensions: '6x4', price: 20450 },
    ],
    imageUrl: 'https://i.postimg.cc/PqWw95GK/db7511d7-ccdb-4630-99bd-607def3928b2.png',
  },
];

export const UPGRADES: Upgrade[] = [
  { id: 'fan', name: 'Ceiling Fan', price: 475, description: 'High-performance outdoor rated fan.', imageUrl: 'https://i.postimg.cc/s2v1pPyT/d42a6c39-ef5d-4baf-9bb2-1d9f10f0fec8.png' },
  { id: 'heater', name: 'Premium Heater', price: 315, description: 'Infrared heating for year-round comfort.', imageUrl: 'https://i.postimg.cc/k58ttFnd/7f066586-3043-4b5e-a893-3100f6bb6d37.png' },
  { 
    id: 'glass-doors', 
    name: 'Glass Doors', 
    description: 'Frameless sliding glass system.', 
    imageUrl: 'https://i.postimg.cc/76rDfSLF/2abfa94d-055d-4551-be6d-9b3e0a4fe43a.png',
    modelPricing: {
      Santorini: { sizes: [], notCompatible: true },
      Amalfi: { sizes: [], notCompatible: true },
      Monaco: {
        sizes: [
          { dimensions: '3m', price: 2099 },
          { dimensions: '4m', price: 2970 },
          { dimensions: '6m', price: 4850 },
        ]
      }
    }
  },
  { 
    id: 'blinds', 
    name: 'Motorised Blinds', 
    description: 'Automated weather and privacy protection.', 
    imageUrl: 'https://i.postimg.cc/Y252v4XF/fad1efb8-6aad-464d-a1c5-e5553375a687.png',
    modelPricing: {
      Santorini: { sizes: [], notCompatible: true },
      Amalfi: {
        sizes: [
          { dimensions: '3m x 2.5m', price: 899 },
          { dimensions: '4m x 2.5m', price: 1385 },
          { dimensions: '6m x 2.5m', price: 1990 },
        ]
      },
      Monaco: {
        sizes: [
          { dimensions: '3m x 2.7m', price: 1199 },
          { dimensions: '4m x 2.7m', price: 1445 },
          { dimensions: '6m x 2.7m', price: 2090 },
        ]
      }
    }
  },
  { 
    id: 'plantation', 
    name: 'Fixed Plantation Panels', 
    description: 'Architectural privacy screening.', 
    imageUrl: 'https://i.postimg.cc/t4QgMB8n/unnamed.jpg',
    modelPricing: {
      Santorini: {
        sizes: [
          { dimensions: '3m x 2.5m', price: 1565 },
          { dimensions: '4m x 2.5m', price: 2130 },
          { dimensions: '6m x 2.5m', price: 3290 },
        ]
      },
      Amalfi: {
        sizes: [
          { dimensions: '3m x 2.5m', price: 1565 },
          { dimensions: '4m x 2.5m', price: 2130 },
          { dimensions: '6m x 2.5m', price: 3290 },
        ]
      },
      Monaco: {
        sizes: [
          { dimensions: '3m x 2.7m', price: 2345 },
          { dimensions: '4m x 2.7m', price: 3205 },
          { dimensions: '6m x 2.7m', price: 4990 },
        ]
      }
    }
  },
];

export const BUDGET_BRACKETS = [
  '$7k to $10k',
  '$10k to $20k',
  '$20k to $35k',
  '$35k+',
];
