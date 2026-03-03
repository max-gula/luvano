import { PergolaModel, Upgrade } from './types';

export const PERGOLA_MODELS: PergolaModel[] = [
  {
    id: 'Santorini',
    name: 'Santorini Range',
    tagline: 'Refined Entry System',
    description: 'A sophisticated manual louver system designed for those who appreciate architectural simplicity and engineering excellence.',
    height: '2.5m',
    features: ['Manual louvers', 'No integrated lighting', 'Engineered aluminium'],
    colors: ['Matte Black', 'White', 'Grey'],
    position: 'Refined entry system for modern homes.',
    sizes: [
      { dimensions: '3x3', price: 7000 },
      { dimensions: '3x4', price: 8500 },
      { dimensions: '6x3', price: 11500 },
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
    colors: ['Matte Black', 'White', 'Grey'],
    position: 'The most popular option for versatile outdoor living.',
    sizes: [
      { dimensions: '3x3', price: 9000 },
      { dimensions: '3x4', price: 10500 },
      { dimensions: '6x3', price: 14500 },
      { dimensions: '6x4', price: 18500, permitRequired: true },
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
    colors: ['Matte Black', 'White', 'Grey'],
    position: 'The ultimate architectural outdoor system.',
    sizes: [
      { dimensions: '3x3', price: 12000 },
      { dimensions: '3x4', price: 15000 },
      { dimensions: '6x3', price: 22500 },
      { dimensions: '6x4', price: 25000, permitRequired: true },
    ],
    imageUrl: 'https://i.postimg.cc/PqWw95GK/db7511d7-ccdb-4630-99bd-607def3928b2.png',
  },
];

export const UPGRADES: Upgrade[] = [
  { id: 'fan', name: 'Ceiling Fan', price: 475, description: 'High-performance outdoor rated fan.', imageUrl: 'https://i.postimg.cc/s2v1pPyT/d42a6c39-ef5d-4baf-9bb2-1d9f10f0fec8.png' },
  { id: 'heater', name: 'Premium Heater', price: 315, description: 'Infrared heating for year-round comfort.', imageUrl: 'https://i.postimg.cc/k58ttFnd/7f066586-3043-4b5e-a893-3100f6bb6d37.png' },
  { id: 'glass-doors', name: 'Glass Doors', price: 2050, description: 'Frameless sliding glass system.', exclusiveTo: ['Monaco'], imageUrl: 'https://i.postimg.cc/76rDfSLF/2abfa94d-055d-4551-be6d-9b3e0a4fe43a.png' },
  { id: 'blinds', name: 'Motorised Blinds', price: 1550, description: 'Automated weather and privacy protection.', imageUrl: 'https://i.postimg.cc/Y252v4XF/fad1efb8-6aad-464d-a1c5-e5553375a687.png' },
  { id: 'plantation', name: 'Fixed Plantation Panels', price: 1550, description: 'Architectural privacy screening.', imageUrl: 'https://i.postimg.cc/t4QgMB8n/unnamed.jpg' },
];

export const BUDGET_BRACKETS = [
  '$7k–$10k',
  '$10k–$20k',
  '$20k–$35k',
  '$35k+',
];
