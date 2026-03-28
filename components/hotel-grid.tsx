'use client';

import { useState } from 'react';
import { Hotel } from '@/lib/types';
import { HotelCard } from './hotel-card';
import { HotelModal } from './hotel-modal';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowUpDown } from 'lucide-react';

interface HotelGridProps {
  hotels: Hotel[];
}

type SortOption = 'price-asc' | 'price-desc' | 'rating-desc' | 'reviews-desc';

export function HotelGrid({ hotels }: HotelGridProps) {
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('rating-desc');

  const sortedHotels = [...hotels].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.priceFrom - b.priceFrom;
      case 'price-desc':
        return b.priceFrom - a.priceFrom;
      case 'rating-desc':
        return b.rating - a.rating;
      case 'reviews-desc':
        return b.reviewCount - a.reviewCount;
      default:
        return 0;
    }
  });

  return (
    <div className="flex-1">
      {/* Sort Controls */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-muted-foreground">
          Tìm thấy <span className="font-semibold text-foreground">{hotels.length}</span> kết quả
        </p>
        <div className="flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4 text-muted-foreground" />
          <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Sắp xếp theo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="rating-desc">Đánh giá cao nhất</SelectItem>
              <SelectItem value="price-asc">Giá thấp nhất</SelectItem>
              <SelectItem value="price-desc">Giá cao nhất</SelectItem>
              <SelectItem value="reviews-desc">Nhiều đánh giá nhất</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Hotel Grid */}
      {sortedHotels.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {sortedHotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onClick={() => setSelectedHotel(hotel)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-lg font-medium text-muted-foreground">
            Không tìm thấy kết quả phù hợp
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
          </p>
        </div>
      )}

      {/* Hotel Modal */}
      <HotelModal
        hotel={selectedHotel}
        open={!!selectedHotel}
        onClose={() => setSelectedHotel(null)}
      />
    </div>
  );
}
