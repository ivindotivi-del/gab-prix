
export interface Product {
  id: string;
  name: string;
  officialPrice: number;
  category: string;
  image: string;
  unit: string;
}

export interface PriceAlert {
  id: string;
  productId: string;
  productName: string;
  storeName: string;
  reportedPrice: number;
  location: {
    latitude: number;
    longitude: number;
  } | null;
  timestamp: number;
  photoUrl: string | null;
  status: 'pending' | 'verified' | 'rejected';
}

export enum AppRoute {
  HOME = 'home',
  SEARCH = 'search',
  REPORTS = 'reports',
  ABOUT = 'about'
}
