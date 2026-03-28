'use client';

import { useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star, MapPin, X, Wifi, Car, Dumbbell, Waves, Coffee, PawPrint, Utensils, Wind, Bath, Tv, Wine, UtensilsCrossed, Shirt, Building2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Hotel, amenityLabels, propertyTypeLabels } from '@/lib/types';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface HotelModalProps {
  hotel: Hotel | null;
  open: boolean;
  onClose: () => void;
}

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="h-4 w-4" />,
  parking: <Car className="h-4 w-4" />,
  gym: <Dumbbell className="h-4 w-4" />,
  pool: <Waves className="h-4 w-4" />,
  breakfast: <Coffee className="h-4 w-4" />,
  petFriendly: <PawPrint className="h-4 w-4" />,
  restaurant: <Utensils className="h-4 w-4" />,
  airConditioning: <Wind className="h-4 w-4" />,
  spa: <Bath className="h-4 w-4" />,
  tv: <Tv className="h-4 w-4" />,
  bar: <Wine className="h-4 w-4" />,
  roomService: <UtensilsCrossed className="h-4 w-4" />,
  laundry: <Shirt className="h-4 w-4" />,
  elevator: <Building2 className="h-4 w-4" />,
};

export function HotelModal({ hotel, open, onClose }: HotelModalProps) {
  const [currentImage, setCurrentImage] = useState(0);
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

  if (!hotel) return null;

  const nextImage = () => {
    const newIndex = (currentImage + 1) % hotel.images.length;
    slideToImage(newIndex, 'right');
  };

  const prevImage = () => {
    const newIndex = (currentImage - 1 + hotel.images.length) % hotel.images.length;
    slideToImage(newIndex, 'left');
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0
    }).format(price);
  };

  const topReviews = hotel.reviews.filter(r => r.rating >= 4).slice(0, 3);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-[90vw] max-h-[90vh] p-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{hotel.name}</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-2 h-full">
          {/* Left - Image Gallery */}
          <div className="relative bg-muted aspect-square md:aspect-auto md:min-h-[500px]">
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
            
            {/* Image Navigation */}
            {hotel.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Thumbnails */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {hotel.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => slideToImage(index, index > currentImage ? 'right' : 'left')}
                      className={cn(
                        'w-12 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300',
                        index === currentImage
                          ? 'border-primary scale-110'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      )}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* Property Type Badge */}
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
              {propertyTypeLabels[hotel.propertyType]}
            </Badge>
          </div>

          {/* Right - Content */}
          <div className="flex flex-col h-full max-h-[90vh] md:max-h-none">
            {/* Header with Book Button */}
            <div className="p-4 border-b bg-card flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-lg text-foreground line-clamp-1">{hotel.name}</h2>
                <p className="text-sm flex items-center gap-1 text-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                  <span className="line-clamp-1">{hotel.location}</span>
                </p>
              </div>
              <Link href={`/hotel/${hotel.id}`}>
                <Button className="shrink-0">
                  Dat cho
                </Button>
              </Link>
            </div>

            {/* Scrollable Content */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-6">
                {/* Rating */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 bg-primary text-primary-foreground px-3 py-1.5 rounded-lg">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-bold">{hotel.rating.toFixed(1)}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">
                      {hotel.rating >= 4.5 ? 'Xuat sac' : hotel.rating >= 4 ? 'Rat tot' : hotel.rating >= 3.5 ? 'Tot' : 'Kha tot'}
                    </p>
                    <p className="text-xs text-muted-foreground">{hotel.reviewCount} danh gia</p>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-semibold mb-2">Gioi thieu</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {hotel.description}
                  </p>
                </div>

                {/* Price */}
                <div className="bg-muted/50 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">Gia tu</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(hotel.priceFrom)}
                    </span>
                    <span className="text-sm text-muted-foreground">- {formatPrice(hotel.priceTo)}/dem</span>
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="font-semibold mb-3">Tien nghi noi bat</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {hotel.amenities.slice(0, 8).map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <span className="text-primary">
                          {amenityIcons[amenity] || <Wifi className="h-4 w-4" />}
                        </span>
                        <span>{amenityLabels[amenity]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Nearby Places */}
                <div>
                  <h3 className="font-semibold mb-3">Dia diem lan can</h3>
                  <div className="space-y-2">
                    {hotel.nearbyPlaces.map((place, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="text-muted-foreground">{place.name}</span>
                        <Badge variant="outline">{place.distance}</Badge>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Top Reviews */}
                {topReviews.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3">Danh gia noi bat</h3>
                    <div className="space-y-3">
                      {topReviews.map((review) => (
                        <div
                          key={review.id}
                          className="bg-muted/30 rounded-lg p-3"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-sm">{review.userName}</span>
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={cn(
                                    'h-3 w-3',
                                    i < Math.round(review.rating)
                                      ? 'fill-accent text-accent'
                                      : 'text-muted'
                                  )}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {review.comment}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
