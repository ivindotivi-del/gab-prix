
import React from 'react';
import { Product } from './types';

export const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Riz Long Grain (1kg)', officialPrice: 1.20, category: 'Alimentation', unit: 'kg', image: 'https://picsum.photos/seed/rice/400/300' },
  { id: '2', name: 'Huile de Tournesol (1L)', officialPrice: 2.10, category: 'Alimentation', unit: 'L', image: 'https://picsum.photos/seed/oil/400/300' },
  { id: '3', name: 'Sucre de Canne (1kg)', officialPrice: 0.95, category: 'Alimentation', unit: 'kg', image: 'https://picsum.photos/seed/sugar/400/300' },
  { id: '4', name: 'Farine de Blé T55 (1kg)', officialPrice: 0.85, category: 'Alimentation', unit: 'kg', image: 'https://picsum.photos/seed/flour/400/300' },
  { id: '5', name: 'Lait Demi-Écrémé (1L)', officialPrice: 1.05, category: 'Produits Laitiers', unit: 'L', image: 'https://picsum.photos/seed/milk/400/300' },
  { id: '6', name: 'Pain de Mie (500g)', officialPrice: 1.50, category: 'Boulangerie', unit: 'paquet', image: 'https://picsum.photos/seed/bread/400/300' },
  { id: '7', name: 'Pâtes Penne (500g)', officialPrice: 0.70, category: 'Alimentation', unit: 'paquet', image: 'https://picsum.photos/seed/pasta/400/300' },
  { id: '8', name: 'Beurre Doux (250g)', officialPrice: 2.40, category: 'Produits Laitiers', unit: 'plaquette', image: 'https://picsum.photos/seed/butter/400/300' },
];

export const Icons = {
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Alert: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  Map: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Camera: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  )
};
