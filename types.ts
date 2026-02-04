export enum BodyType {
  Sedan = 'Sedan',
  SUV = 'SUV',
  Truck = 'Truck',
  Coupe = 'Coupe',
  Hatchback = 'Hatchback',
  Convertible = 'Convertible'
}

export enum FuelType {
  Gasoline = 'Gasoline',
  Hybrid = 'Hybrid',
  Electric = 'Electric',
  Diesel = 'Diesel'
}

export enum Transmission {
  Automatic = 'Automatic',
  Manual = 'Manual',
  CVT = 'CVT'
}

export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  bodyType: BodyType;
  fuelType: FuelType;
  transmission: Transmission;
  color: string;
  image: string;
  images: string[];
  features: string[];
  description: string;
  vin: string;
  isCertified: boolean;
  history: string;
}

export interface FilterState {
  make: string;
  minPrice: number;
  maxPrice: number;
  minYear: number;
  maxYear: number;
  bodyType: string;
  maxMileage: number;
}
