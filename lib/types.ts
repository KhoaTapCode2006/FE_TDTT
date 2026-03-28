export interface Hotel {
  id: string;
  name: string;
  location: string;
  district: string;
  city: string;
  images: string[];
  priceFrom: number;
  priceTo: number;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  amenities: string[];
  nearbyPlaces: NearbyPlace[];
  propertyType: PropertyType;
  description: string;
  isAvailable: boolean;
  rooms: Room[];
}

export interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
}

export interface NearbyPlace {
  name: string;
  distance: string;
  type: 'attraction' | 'transport' | 'shopping' | 'dining';
}

export interface Room {
  id: string;
  name: string;
  price: number;
  maxGuests: number;
  amenities: string[];
  images: string[];
  isAvailable: boolean;
}

export type PropertyType = 
  | 'hotel' 
  | 'apartment' 
  | 'penthouse' 
  | 'homestay' 
  | 'villa' 
  | 'resort' 
  | 'motel'
  | 'guesthouse';

export const propertyTypeLabels: Record<PropertyType, string> = {
  hotel: 'Khách sạn',
  apartment: 'Chung cư',
  penthouse: 'Penthouse',
  homestay: 'Homestay',
  villa: 'Biệt thự',
  resort: 'Resort',
  motel: 'Nhà nghỉ',
  guesthouse: 'Nhà khách'
};

export const amenityLabels: Record<string, string> = {
  wifi: 'Wifi miễn phí',
  parking: 'Chỗ đỗ xe',
  pool: 'Hồ bơi',
  gym: 'Phòng gym',
  spa: 'Spa',
  restaurant: 'Nhà hàng',
  bar: 'Quầy bar',
  roomService: 'Dịch vụ phòng',
  airConditioning: 'Điều hòa',
  petFriendly: 'Cho phép thú cưng',
  laundry: 'Giặt ủi',
  breakfast: 'Bữa sáng',
  kitchen: 'Bếp',
  balcony: 'Ban công',
  oceanView: 'View biển',
  cityView: 'View thành phố',
  tv: 'TV',
  minibar: 'Minibar',
  safe: 'Két an toàn',
  elevator: 'Thang máy'
};

export const priceRanges = [
  { label: 'Dưới 1 triệu', min: 0, max: 1000000 },
  { label: '1 - 2 triệu', min: 1000000, max: 2000000 },
  { label: '2 - 5 triệu', min: 2000000, max: 5000000 },
  { label: '5 - 15 triệu', min: 5000000, max: 15000000 },
  { label: '15 - 50 triệu', min: 15000000, max: 50000000 },
  { label: '50 - 100 triệu', min: 50000000, max: 100000000 }
];

export interface SearchFilters {
  location: string;
  checkIn: Date | null;
  checkOut: Date | null;
  guests: number;
  budget: { min: number; max: number };
  amenities: string[];
  rating: number;
  propertyTypes: PropertyType[];
  availableOnly: boolean;
}
