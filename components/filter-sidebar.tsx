'use client';

import { useState } from 'react';
import { Star, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { priceRanges, propertyTypeLabels, amenityLabels, PropertyType } from '@/lib/types';
import { cn } from '@/lib/utils';

interface FilterSidebarProps {
  onFilterChange: (filters: {
    priceRange: { min: number; max: number } | null;
    rating: number | null;
    amenities: string[];
    propertyTypes: PropertyType[];
    availableOnly: boolean;
  }) => void;
}

export function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
  const [selectedPriceRange, setSelectedPriceRange] = useState<{ min: number; max: number } | null>(null);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<PropertyType[]>([]);
  const [availableOnly, setAvailableOnly] = useState(false);

  const handleFilterChange = () => {
    onFilterChange({
      priceRange: selectedPriceRange,
      rating: selectedRating,
      amenities: selectedAmenities,
      propertyTypes: selectedPropertyTypes,
      availableOnly
    });
  };

  const toggleAmenity = (amenity: string) => {
    const newAmenities = selectedAmenities.includes(amenity)
      ? selectedAmenities.filter(a => a !== amenity)
      : [...selectedAmenities, amenity];
    setSelectedAmenities(newAmenities);
  };

  const togglePropertyType = (type: PropertyType) => {
    const newTypes = selectedPropertyTypes.includes(type)
      ? selectedPropertyTypes.filter(t => t !== type)
      : [...selectedPropertyTypes, type];
    setSelectedPropertyTypes(newTypes);
  };

  const clearFilters = () => {
    setSelectedPriceRange(null);
    setSelectedRating(null);
    setSelectedAmenities([]);
    setSelectedPropertyTypes([]);
    setAvailableOnly(false);
    onFilterChange({
      priceRange: null,
      rating: null,
      amenities: [],
      propertyTypes: [],
      availableOnly: false
    });
  };

  const FilterContent = () => (
    <div className="space-y-4">
      {/* Clear Filters */}
      {(selectedPriceRange || selectedRating || selectedAmenities.length > 0 || selectedPropertyTypes.length > 0 || availableOnly) && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="w-full justify-start text-destructive">
          <X className="mr-2 h-4 w-4" />
          Xóa bộ lọc
        </Button>
      )}

      <Accordion type="multiple" defaultValue={['price', 'rating', 'amenities', 'property', 'availability']} className="w-full">
        {/* Price Range */}
        <AccordionItem value="price">
          <AccordionTrigger className="text-sm font-semibold">Khoảng giá</AccordionTrigger>
          <AccordionContent>
            <RadioGroup
              value={selectedPriceRange ? `${selectedPriceRange.min}-${selectedPriceRange.max}` : ''}
              onValueChange={(value) => {
                if (value) {
                  const [min, max] = value.split('-').map(Number);
                  setSelectedPriceRange({ min, max });
                } else {
                  setSelectedPriceRange(null);
                }
              }}
            >
              {priceRanges.map((range) => (
                <div key={range.label} className="flex items-center space-x-2 py-1">
                  <RadioGroupItem value={`${range.min}-${range.max}`} id={`price-${range.min}`} />
                  <Label htmlFor={`price-${range.min}`} className="text-sm cursor-pointer">
                    {range.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>

        {/* Rating */}
        <AccordionItem value="rating">
          <AccordionTrigger className="text-sm font-semibold">Đánh giá</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map((rating) => (
                <button
                  key={rating}
                  onClick={() => setSelectedRating(selectedRating === rating ? null : rating)}
                  className={cn(
                    'flex items-center gap-1 px-3 py-1.5 rounded-lg border transition-colors w-full',
                    selectedRating === rating
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border hover:border-primary/50'
                  )}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'h-4 w-4',
                        i < rating ? 'fill-accent text-accent' : 'text-muted'
                      )}
                    />
                  ))}
                  <span className="ml-2 text-sm">trở lên</span>
                </button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Amenities */}
        <AccordionItem value="amenities">
          <AccordionTrigger className="text-sm font-semibold">Tiện nghi</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-1 gap-2">
              {Object.entries(amenityLabels).slice(0, 12).map(([key, label]) => (
                <div key={key} className="flex items-center space-x-2">
                  <Checkbox
                    id={`amenity-${key}`}
                    checked={selectedAmenities.includes(key)}
                    onCheckedChange={() => toggleAmenity(key)}
                  />
                  <Label htmlFor={`amenity-${key}`} className="text-sm cursor-pointer">
                    {label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Property Type */}
        <AccordionItem value="property">
          <AccordionTrigger className="text-sm font-semibold">Loại hình</AccordionTrigger>
          <AccordionContent>
            <div className="grid grid-cols-1 gap-2">
              {Object.entries(propertyTypeLabels).map(([key, label]) => (
                <div key={key} className="flex items-center space-x-2">
                  <Checkbox
                    id={`property-${key}`}
                    checked={selectedPropertyTypes.includes(key as PropertyType)}
                    onCheckedChange={() => togglePropertyType(key as PropertyType)}
                  />
                  <Label htmlFor={`property-${key}`} className="text-sm cursor-pointer">
                    {label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Availability */}
        <AccordionItem value="availability">
          <AccordionTrigger className="text-sm font-semibold">Trạng thái</AccordionTrigger>
          <AccordionContent>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="available-only"
                checked={availableOnly}
                onCheckedChange={(checked) => setAvailableOnly(checked as boolean)}
              />
              <Label htmlFor="available-only" className="text-sm cursor-pointer">
                Chỉ hiện còn phòng
              </Label>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button onClick={handleFilterChange} className="w-full">
        Áp dụng bộ lọc
      </Button>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-20 bg-card rounded-xl shadow-sm border p-4">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <SlidersHorizontal className="h-5 w-5" />
            Bộ lọc
          </h3>
          <FilterContent />
        </div>
      </aside>

      {/* Mobile Sheet */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 shadow-lg">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Bộ lọc
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <SlidersHorizontal className="h-5 w-5" />
              Bộ lọc
            </SheetTitle>
          </SheetHeader>
          <div className="mt-4">
            <FilterContent />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
