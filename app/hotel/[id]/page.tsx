'use client';

import { use, useState, useCallback } from 'react';
import { mockHotels } from '@/lib/mock-data';
import { Header } from '@/components/header';
import { Chatbot } from '@/components/chatbot';
import { amenityLabels, propertyTypeLabels } from '@/lib/types';
import { 
  ChevronLeft, ChevronRight, Star, MapPin, Wifi, Car, Dumbbell, Waves, 
  Coffee, PawPrint, Utensils, Wind, Bath, Tv, Wine, UtensilsCrossed, 
  Shirt, Building2, Users, Check, Calendar, ArrowLeft, Navigation
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="h-5 w-5" />,
  parking: <Car className="h-5 w-5" />,
  gym: <Dumbbell className="h-5 w-5" />,
  pool: <Waves className="h-5 w-5" />,
  breakfast: <Coffee className="h-5 w-5" />,
  petFriendly: <PawPrint className="h-5 w-5" />,
  restaurant: <Utensils className="h-5 w-5" />,
  airConditioning: <Wind className="h-5 w-5" />,
  spa: <Bath className="h-5 w-5" />,
  tv: <Tv className="h-5 w-5" />,
  bar: <Wine className="h-5 w-5" />,
  roomService: <UtensilsCrossed className="h-5 w-5" />,
  laundry: <Shirt className="h-5 w-5" />,
  elevator: <Building2 className="h-5 w-5" />,
};

// Generate fake coordinates for demo
const generateCoordinates = (city: string): { lat: number; lng: number } => {
  const cityCoords: Record<string, { lat: number; lng: number }> = {
    'Ho Chi Minh': { lat: 10.8231, lng: 106.6297 },
    'Ha Noi': { lat: 21.0285, lng: 105.8542 },
    'Da Nang': { lat: 16.0544, lng: 108.2022 },
    'Nha Trang': { lat: 12.2388, lng: 109.1967 },
    'Phu Quoc': { lat: 10.2899, lng: 103.9840 },
    'Da Lat': { lat: 11.9404, lng: 108.4583 },
    'Hoi An': { lat: 15.8801, lng: 108.3380 },
    'Vung Tau': { lat: 10.3460, lng: 107.0843 },
  };
  
  const base = cityCoords[city] || { lat: 10.8231, lng: 106.6297 };
  return {
    lat: base.lat + (Math.random() - 0.5) * 0.05,
    lng: base.lng + (Math.random() - 0.5) * 0.05
  };
};

export default function HotelDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const hotel = mockHotels.find(h => h.id === id);
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [isSliding, setIsSliding] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');

  const slideToImage = useCallback((newIndex: number, direction: 'left' | 'right') => {
    if (isSliding || !hotel) return;
    setSlideDirection(direction);
    setIsSliding(true);
    
    setTimeout(() => {
      setCurrentImage(newIndex);
      setIsSliding(false);
    }, 300);
  }, [isSliding, hotel]);

  if (!hotel) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex flex-col items-center justify-center py-20">
          <h1 className="text-2xl font-bold mb-4">Khong tim thay khach san</h1>
          <Link href="/">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay ve trang chu
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const coordinates = generateCoordinates(hotel.city);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(price);
  };

  const nextImage = () => {
    const newIndex = (currentImage + 1) % hotel.images.length;
    slideToImage(newIndex, 'right');
  };

  const prevImage = () => {
    const newIndex = (currentImage - 1 + hotel.images.length) % hotel.images.length;
    slideToImage(newIndex, 'left');
  };

  // Generate more rooms for display
  const displayRooms = hotel.rooms.length > 0 ? hotel.rooms : [
    { id: 'r1', name: 'Phong Standard', price: hotel.priceFrom, maxGuests: 2, amenities: ['wifi', 'tv', 'airConditioning'], images: [], isAvailable: true },
    { id: 'r2', name: 'Phong Deluxe', price: Math.round(hotel.priceFrom * 1.3), maxGuests: 2, amenities: ['wifi', 'tv', 'airConditioning', 'minibar'], images: [], isAvailable: true },
    { id: 'r3', name: 'Phong Suite', price: Math.round(hotel.priceFrom * 1.8), maxGuests: 3, amenities: ['wifi', 'tv', 'airConditioning', 'minibar', 'balcony'], images: [], isAvailable: hotel.isAvailable },
    { id: 'r4', name: 'Phong Family', price: Math.round(hotel.priceFrom * 2.2), maxGuests: 4, amenities: ['wifi', 'tv', 'airConditioning', 'minibar', 'kitchen'], images: [], isAvailable: hotel.isAvailable }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Breadcrumb */}
      <div className="bg-muted/50 border-b">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
              Trang chu
            </Link>
            <span className="text-muted-foreground">/</span>
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
              {hotel.city}
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-foreground font-medium">{hotel.name}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-primary text-primary-foreground">
                {propertyTypeLabels[hotel.propertyType]}
              </Badge>
              {!hotel.isAvailable && (
                <Badge variant="destructive">Het phong</Badge>
              )}
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              {hotel.name}
            </h1>
            <p className="text-foreground flex items-center gap-1">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              {hotel.location}, {hotel.city}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="flex items-center gap-2 justify-end">
                <div className="flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="font-bold">{hotel.rating.toFixed(1)}</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">
                    {hotel.rating >= 4.5 ? 'Xuat sac' : hotel.rating >= 4 ? 'Rat tot' : 'Tot'}
                  </p>
                  <p className="text-xs text-muted-foreground">{hotel.reviewCount} danh gia</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="lg:col-span-2 relative aspect-[16/10] rounded-xl overflow-hidden">
            <div 
              className={cn(
                "w-full h-full transition-all duration-300 ease-out",
                isSliding && slideDirection === 'right' && "translate-x-[-100%] opacity-0",
                isSliding && slideDirection === 'left' && "translate-x-[100%] opacity-0"
              )}
            >
              <img
                src={hotel.images[currentImage]}
                alt={hotel.name}
                className="w-full h-full object-cover"
              />
            </div>
            {hotel.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
          <div className="hidden lg:grid grid-cols-2 gap-4">
            {hotel.images.slice(0, 4).map((img, index) => (
              <button
                key={index}
                onClick={() => slideToImage(index, index > currentImage ? 'right' : 'left')}
                className={cn(
                  'aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all duration-300',
                  index === currentImage ? 'border-primary' : 'border-transparent hover:border-primary/50'
                )}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Tabs Content */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
            <TabsTrigger 
              value="overview"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              Tong quan
            </TabsTrigger>
            <TabsTrigger 
              value="rooms"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              Phong trong
            </TabsTrigger>
            <TabsTrigger 
              value="amenities"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              Tien nghi
            </TabsTrigger>
            <TabsTrigger 
              value="reviews"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              Danh gia
            </TabsTrigger>
            <TabsTrigger 
              value="map"
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
            >
              Ban do
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Gioi thieu</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {hotel.description}
                    </p>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      Khach san cung cap cac dich vu va tien nghi hang dau, dam bao mang den cho quy khach trai nghiem nghi duong tuyet voi nhat. 
                      Voi vi tri thuan loi, quy khach co the de dang di chuyen den cac diem tham quan noi tieng trong khu vuc.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Dia diem lan can</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {hotel.nearbyPlaces.map((place, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                          <div className="flex items-center gap-3">
                            <MapPin className="h-4 w-4 text-primary" />
                            <span className="text-sm">{place.name}</span>
                          </div>
                          <Badge variant="outline">{place.distance}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Tien nghi noi bat</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {hotel.amenities.slice(0, 9).map((amenity) => (
                        <div key={amenity} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                          <span className="text-primary">
                            {amenityIcons[amenity] || <Check className="h-5 w-5" />}
                          </span>
                          <span className="text-sm">{amenityLabels[amenity]}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Mini Map in Overview */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Navigation className="h-5 w-5 text-primary" />
                      Vi tri
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                      <iframe
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(hotel.location + ', ' + hotel.city + ', Vietnam')}&zoom=15`}
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{hotel.location}, {hotel.district}, {hotel.city}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Booking Card */}
              <div className="lg:col-span-1">
                <Card className="sticky top-20">
                  <CardHeader>
                    <CardTitle>Dat phong</CardTitle>
                    <CardDescription>Chon ngay va dat phong ngay</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">Gia tu</p>
                      <p className="text-2xl font-bold text-primary">
                        {formatPrice(hotel.priceFrom)}
                      </p>
                      <p className="text-xs text-muted-foreground">moi dem</p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Nhan phong: 14:00</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Tra phong: 12:00</span>
                      </div>
                    </div>

                    <Separator />

                    <Button className="w-full" size="lg" disabled={!hotel.isAvailable}>
                      {hotel.isAvailable ? 'Chon phong' : 'Het phong'}
                    </Button>

                    <p className="text-xs text-center text-muted-foreground">
                      Mien phi huy trong vong 24 gio
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Rooms Tab */}
          <TabsContent value="rooms" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {displayRooms.map((room) => (
                <Card 
                  key={room.id} 
                  className={cn(
                    'cursor-pointer transition-all',
                    selectedRoom === room.id ? 'ring-2 ring-primary' : 'hover:shadow-md',
                    !room.isAvailable && 'opacity-60'
                  )}
                  onClick={() => room.isAvailable && setSelectedRoom(room.id)}
                >
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{room.name}</CardTitle>
                      {!room.isAvailable && <Badge variant="destructive">Het phong</Badge>}
                    </div>
                    <CardDescription className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      Toi da {room.maxGuests} khach
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {room.amenities.slice(0, 4).map((amenity) => (
                        <Badge key={amenity} variant="secondary" className="text-xs">
                          {amenityLabels[amenity] || amenity}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-lg font-bold text-primary">
                          {formatPrice(room.price)}
                        </p>
                        <p className="text-xs text-muted-foreground">moi dem</p>
                      </div>
                      <Button size="sm" disabled={!room.isAvailable}>
                        {room.isAvailable ? 'Chon phong' : 'Het phong'}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Amenities Tab */}
          <TabsContent value="amenities">
            <Card>
              <CardHeader>
                <CardTitle>Tat ca tien nghi</CardTitle>
                <CardDescription>Danh sach day du cac tien nghi co tai {hotel.name}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {hotel.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                      <span className="text-primary">
                        {amenityIcons[amenity] || <Check className="h-5 w-5" />}
                      </span>
                      <span>{amenityLabels[amenity]}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Danh gia tu khach hang</CardTitle>
                    <CardDescription>{hotel.reviewCount} danh gia</CardDescription>
                  </div>
                  <div className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg">
                    <Star className="h-5 w-5 fill-current" />
                    <span className="text-xl font-bold">{hotel.rating.toFixed(1)}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {hotel.reviews.map((review) => (
                    <div key={review.id} className="border-b last:border-0 pb-4 last:pb-0">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="font-semibold text-primary">
                              {review.userName.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{review.userName}</p>
                            <p className="text-xs text-muted-foreground">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={cn(
                                'h-4 w-4',
                                i < Math.round(review.rating)
                                  ? 'fill-accent text-accent'
                                  : 'text-muted'
                              )}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Map Tab */}
          <TabsContent value="map">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Navigation className="h-5 w-5 text-primary" />
                  Vi tri khach san
                </CardTitle>
                <CardDescription>
                  {hotel.location}, {hotel.district}, {hotel.city}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-[16/9] rounded-lg overflow-hidden bg-muted mb-4">
                  <iframe
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(hotel.location + ', ' + hotel.city + ', Vietnam')}&zoom=16`}
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      Dia chi
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {hotel.location}<br />
                      {hotel.district}, {hotel.city}
                    </p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-2">Dia diem gan do</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {hotel.nearbyPlaces.slice(0, 3).map((place, index) => (
                        <li key={index} className="flex justify-between">
                          <span>{place.name}</span>
                          <span className="text-primary">{place.distance}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Chatbot */}
      <Chatbot />

      {/* Footer */}
      <footer className="bg-card border-t py-8 mt-12">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 StayEase. Tat ca quyen duoc bao luu.</p>
        </div>
      </footer>
    </div>
  );
}
