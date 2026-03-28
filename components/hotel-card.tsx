'use client';

import { useState, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, MapPin, MessageSquare, Wifi, Car, Dumbbell, Waves, Coffee, PawPrint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Hotel, amenityLabels, propertyTypeLabels } from '@/lib/types';
import { cn } from '@/lib/utils';

interface HotelCardProps {
  hotel: Hotel;
  onClick: () => void;
}

const amenityIcons: Record<string, React.ReactNode> = {
  wifi: <Wifi className="h-3.5 w-3.5" />,
  parking: <Car className="h-3.5 w-3.5" />,
  gym: <Dumbbell className="h-3.5 w-3.5" />,
  pool: <Waves className="h-3.5 w-3.5" />,
  breakfast: <Coffee className="h-3.5 w-3.5" />,
  petFriendly: <PawPrint className="h-3.5 w-3.5" />,
};

export function HotelCard({ hotel, onClick }: HotelCardProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [nextImage, setNextImage] = useState(0);
  const [isSliding, setIsSliding] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const containerRef = useRef<HTMLDivElement>(null);

  const slideToImage = useCallback((newIndex: number, direction: 'left' | 'right') => {
    if (isSliding) return;
    
    setNextImage(newIndex);
    setSlideDirection(direction);
    setIsSliding(true);
    
    setTimeout(() => {
      setCurrentImage(newIndex);
      setIsSliding(false);
    }, 400);
  }, [isSliding]);

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newIndex = (currentImage + 1) % hotel.images.length;
    slideToImage(newIndex, 'right');
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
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

  const displayedAmenities = hotel.amenities.slice(0, 4);

  return (
    <div
      onClick={onClick}
      className="group bg-card rounded-xl border shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden"
    >
      {/* Image Slider */}
      <div ref={containerRef} className="relative aspect-[4/3] overflow-hidden">
        {/* Current Image */}
        <div 
          className={cn(
            "absolute inset-0 w-full h-full transition-all duration-400 ease-out",
            isSliding && slideDirection === 'right' && "-translate-x-full opacity-70",
            isSliding && slideDirection === 'left' && "translate-x-full opacity-70"
          )}
        >
          <img
            src={hotel.images[currentImage]}
            alt={hotel.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        
        {/* Next Image (incoming) */}
        {isSliding && (
          <div 
            className={cn(
              "absolute inset-0 w-full h-full transition-all duration-400 ease-out",
              slideDirection === 'right' && "translate-x-0 animate-slide-in-right",
              slideDirection === 'left' && "translate-x-0 animate-slide-in-left"
            )}
            style={{
              animation: slideDirection === 'right' 
                ? 'slideInRight 0.4s ease-out forwards'
                : 'slideInLeft 0.4s ease-out forwards'
            }}
          >
            <img
              src={hotel.images[nextImage]}
              alt={hotel.name}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        
        {/* Image Navigation */}
        {hotel.images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 z-10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110 z-10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            
            {/* Image Dots */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
              {hotel.images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.stopPropagation();
                    slideToImage(index, index > currentImage ? 'right' : 'left');
                  }}
                  className={cn(
                    'w-1.5 h-1.5 rounded-full transition-all duration-300',
                    index === currentImage 
                      ? 'bg-background w-3' 
                      : 'bg-background/50 hover:bg-background/75'
                  )}
                />
              ))}
            </div>
          </>
        )}

        {/* Property Type Badge */}
        <Badge className="absolute top-2 left-2 bg-primary/90 text-primary-foreground z-10">
          {propertyTypeLabels[hotel.propertyType]}
        </Badge>

        {/* Availability Badge */}
        {!hotel.isAvailable && (
          <Badge variant="destructive" className="absolute top-2 right-2 z-10">
            Het phong
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Header */}
        <div>
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {hotel.name}
          </h3>
          <p className="text-sm flex items-center gap-1 mt-1 text-foreground">
            <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="line-clamp-1">{hotel.location}</span>
          </p>
        </div>

        {/* Rating & Reviews */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-primary/10 text-primary px-2 py-0.5 rounded-md">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span className="text-sm font-semibold">{hotel.rating.toFixed(1)}</span>
          </div>
          
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-auto p-0 text-muted-foreground hover:text-primary"
                onClick={(e) => e.stopPropagation()}
              >
                <MessageSquare className="h-3.5 w-3.5 mr-1" />
                <span className="text-xs">{hotel.reviewCount} danh gia</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80" onClick={(e) => e.stopPropagation()}>
              <div className="space-y-3">
                <h4 className="font-semibold">Danh gia noi bat</h4>
                {hotel.reviews.slice(0, 3).map((review) => (
                  <div key={review.id} className="border-b last:border-0 pb-2 last:pb-0">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{review.userName}</span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              'h-3 w-3',
                              i < Math.round(review.rating) ? 'fill-accent text-accent' : 'text-muted'
                            )}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {review.comment}
                    </p>
                  </div>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Nearby Places */}
        <div className="flex flex-wrap gap-1">
          {hotel.nearbyPlaces.slice(0, 2).map((place, index) => (
            <Badge key={index} variant="secondary" className="text-xs font-normal">
              {place.name} - {place.distance}
            </Badge>
          ))}
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-2">
          {displayedAmenities.map((amenity) => (
            <span
              key={amenity}
              className="inline-flex items-center gap-1 text-xs text-muted-foreground"
            >
              {amenityIcons[amenity] || null}
              <span>{amenityLabels[amenity]}</span>
            </span>
          ))}
          {hotel.amenities.length > 4 && (
            <span className="text-xs text-primary">
              +{hotel.amenities.length - 4}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="pt-2 border-t">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-muted-foreground">Tu </span>
              <span className="text-lg font-bold text-primary">
                {formatPrice(hotel.priceFrom)}
              </span>
              <span className="text-xs text-muted-foreground">/dem</span>
            </div>
            <Button size="sm" variant="outline" className="text-xs">
              Xem chi tiet
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
