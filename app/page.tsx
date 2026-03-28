'use client';

import { useState, useMemo } from 'react';
import { Header } from '@/components/header';
import { SearchBar } from '@/components/search-bar';
import { FilterSidebar } from '@/components/filter-sidebar';
import { HotelGrid } from '@/components/hotel-grid';
import { Chatbot } from '@/components/chatbot';
import { AnimatedQuotes } from '@/components/animated-quotes';
import { mockHotels } from '@/lib/mock-data';
import { PropertyType } from '@/lib/types';

export default function HomePage() {
  const [searchFilters, setSearchFilters] = useState({
    location: '',
    checkIn: undefined as Date | undefined,
    checkOut: undefined as Date | undefined,
    guests: 2,
    budgetMin: 0,
    budgetMax: 100000000
  });

  const [sidebarFilters, setSidebarFilters] = useState({
    priceRange: null as { min: number; max: number } | null,
    rating: null as number | null,
    amenities: [] as string[],
    propertyTypes: [] as PropertyType[],
    availableOnly: false
  });

  const filteredHotels = useMemo(() => {
    return mockHotels.filter((hotel) => {
      // Location filter
      if (searchFilters.location) {
        const searchTerm = searchFilters.location.toLowerCase();
        const matchesLocation = 
          hotel.city.toLowerCase().includes(searchTerm) ||
          hotel.district.toLowerCase().includes(searchTerm) ||
          hotel.location.toLowerCase().includes(searchTerm);
        if (!matchesLocation) return false;
      }

      // Budget filter from search bar
      if (hotel.priceFrom > searchFilters.budgetMax || hotel.priceTo < searchFilters.budgetMin) {
        return false;
      }

      // Price range filter from sidebar
      if (sidebarFilters.priceRange) {
        if (hotel.priceFrom > sidebarFilters.priceRange.max || 
            hotel.priceTo < sidebarFilters.priceRange.min) {
          return false;
        }
      }

      // Rating filter
      if (sidebarFilters.rating && hotel.rating < sidebarFilters.rating) {
        return false;
      }

      // Amenities filter
      if (sidebarFilters.amenities.length > 0) {
        const hasAllAmenities = sidebarFilters.amenities.every(
          amenity => hotel.amenities.includes(amenity)
        );
        if (!hasAllAmenities) return false;
      }

      // Property type filter
      if (sidebarFilters.propertyTypes.length > 0) {
        if (!sidebarFilters.propertyTypes.includes(hotel.propertyType)) {
          return false;
        }
      }

      // Availability filter
      if (sidebarFilters.availableOnly && !hotel.isAvailable) {
        return false;
      }

      return true;
    });
  }, [searchFilters, sidebarFilters]);

  // Sort by amenities match count and then rating when amenities filter is active
  const sortedHotels = useMemo(() => {
    if (sidebarFilters.amenities.length === 0) return filteredHotels;

    return [...filteredHotels].sort((a, b) => {
      const aMatchCount = sidebarFilters.amenities.filter(am => a.amenities.includes(am)).length;
      const bMatchCount = sidebarFilters.amenities.filter(am => b.amenities.includes(am)).length;
      
      if (bMatchCount !== aMatchCount) return bMatchCount - aMatchCount;
      return b.rating - a.rating;
    });
  }, [filteredHotels, sidebarFilters.amenities]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary/80 text-primary-foreground py-12 md:py-16">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=600&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="text-center mb-8">
            {/* Animated Quotes */}
            <AnimatedQuotes />
            <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto text-pretty mt-4">
              Kham pha hang ngan khach san, resort, homestay voi gia uu dai nhat
            </p>
          </div>
          
          <SearchBar
            onSearch={(filters) => setSearchFilters(filters)}
          />
        </div>
      </section>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex gap-6">
          <FilterSidebar
            onFilterChange={(filters) => setSidebarFilters(filters)}
          />
          <HotelGrid hotels={sortedHotels} />
        </div>
      </main>

      {/* Chatbot */}
      <Chatbot />

      {/* Footer */}
      <footer className="bg-card border-t py-8 mt-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold mb-4">Ve StayEase</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Gioi thieu</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Doi ngu</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Tuyen dung</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ho tro</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Trung tam tro giup</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Chinh sach huy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">An toan</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Chinh sach</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Dieu khoan su dung</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Quyen rieng tu</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Cookie</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Lien he</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Email: support@stayease.vn</li>
                <li>Hotline: 1900 1234</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 StayEase. Tat ca quyen duoc bao luu.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
