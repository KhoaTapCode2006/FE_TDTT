'use client';

import { useState } from 'react';
import { CalendarIcon, MapPin, Users, Search, Wallet, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { cities } from '@/lib/mock-data';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SearchBarProps {
  onSearch: (filters: {
    location: string;
    checkIn: Date | undefined;
    checkOut: Date | undefined;
    guests: number;
    budgetMin: number;
    budgetMax: number;
  }) => void;
}

type Currency = 'VND' | 'USD' | 'EUR' | 'CNY' | 'JPY';

const currencyConfig: Record<Currency, { symbol: string; rate: number; max: number; step: number }> = {
  VND: { symbol: '₫', rate: 1, max: 100000000, step: 500000 },
  USD: { symbol: '$', rate: 25000, max: 4000, step: 20 },
  EUR: { symbol: '€', rate: 27000, max: 3700, step: 20 },
  CNY: { symbol: '¥', rate: 3500, max: 28600, step: 100 },
  JPY: { symbol: '¥', rate: 165, max: 606060, step: 3000 },
};

export function SearchBar({ onSearch }: SearchBarProps) {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState<Date>();
  const [checkOut, setCheckOut] = useState<Date>();
  const [guests, setGuests] = useState(2);
  const [budget, setBudget] = useState([0, 100000000]);
  const [currency, setCurrency] = useState<Currency>('VND');
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);

  const filteredCities = cities.filter(city =>
    city.toLowerCase().includes(location.toLowerCase())
  );

  const formatBudget = (value: number, curr: Currency) => {
    const config = currencyConfig[curr];
    const convertedValue = value / config.rate;
    
    if (curr === 'VND') {
      return new Intl.NumberFormat('vi-VN', {
        style: 'decimal',
        maximumFractionDigits: 0
      }).format(value) + ' ₫';
    }
    
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: curr,
      maximumFractionDigits: curr === 'JPY' ? 0 : 2
    }).format(convertedValue);
  };

  const handleCurrencyChange = (newCurrency: Currency) => {
    const oldConfig = currencyConfig[currency];
    const newConfig = currencyConfig[newCurrency];
    
    // Convert budget to VND first, then to new currency
    const budgetInVND = budget;
    const newMax = newConfig.max * newConfig.rate;
    
    setBudget([
      Math.min(budget[0], newMax),
      Math.min(budget[1], newMax)
    ]);
    setCurrency(newCurrency);
  };

  const handleSearch = () => {
    onSearch({
      location,
      checkIn,
      checkOut,
      guests,
      budgetMin: budget[0],
      budgetMax: budget[1]
    });
  };

  const currentConfig = currencyConfig[currency];

  return (
    <div className="bg-card rounded-xl shadow-lg p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
        {/* Location */}
        <div className="lg:col-span-2 relative">
          <label className="text-xs font-medium text-foreground mb-1.5 block">Dia diem</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Ban muon di dau?"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                setShowLocationSuggestions(true);
              }}
              onFocus={() => setShowLocationSuggestions(true)}
              onBlur={() => setTimeout(() => setShowLocationSuggestions(false), 200)}
              className="pl-10"
            />
            {showLocationSuggestions && filteredCities.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-card border rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                {filteredCities.map((city) => (
                  <button
                    key={city}
                    className="w-full px-4 py-2 text-left hover:bg-muted transition-colors flex items-center gap-2 text-foreground"
                    onClick={() => {
                      setLocation(city);
                      setShowLocationSuggestions(false);
                    }}
                  >
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Check-in */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Nhan phong</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal h-10"
              >
                <CalendarIcon className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
                {checkIn ? (
                  <span className="text-foreground font-medium truncate">
                    {format(checkIn, 'dd/MM/yyyy', { locale: vi })}
                  </span>
                ) : (
                  <span className="text-muted-foreground">Chon ngay</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkIn}
                onSelect={setCheckIn}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Check-out */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Tra phong</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start text-left font-normal h-10"
              >
                <CalendarIcon className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
                {checkOut ? (
                  <span className="text-foreground font-medium truncate">
                    {format(checkOut, 'dd/MM/yyyy', { locale: vi })}
                  </span>
                ) : (
                  <span className="text-muted-foreground">Chon ngay</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={checkOut}
                onSelect={setCheckOut}
                disabled={(date) => date < (checkIn || new Date())}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Guests */}
        <div>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">So khach</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start h-10">
                <Users className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="text-foreground font-medium">{guests} khach</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64" align="start">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">So khach</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                    >
                      -
                    </Button>
                    <span className="w-8 text-center">{guests}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setGuests(Math.min(10, guests + 1))}
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>

        {/* Search Button - Desktop */}
        <div className="hidden lg:flex items-end">
          <Button onClick={handleSearch} className="w-full h-10">
            <Search className="mr-2 h-4 w-4" />
            Tim kiem
          </Button>
        </div>
      </div>

      {/* Budget Slider */}
      <div className="mt-4 pt-4 border-t">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <Wallet className="h-4 w-4" />
              Ngan sach
            </label>
            <Select value={currency} onValueChange={(val) => handleCurrencyChange(val as Currency)}>
              <SelectTrigger className="h-7 w-20 text-xs">
                <Globe className="h-3 w-3 mr-1" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="VND">VND</SelectItem>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="EUR">EUR</SelectItem>
                <SelectItem value="CNY">CNY</SelectItem>
                <SelectItem value="JPY">JPY</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <span className="text-sm font-medium text-primary">
            {formatBudget(budget[0], currency)} - {formatBudget(budget[1], currency)}
          </span>
        </div>
        <Slider
          value={budget}
          onValueChange={setBudget}
          min={0}
          max={100000000}
          step={500000}
          className="w-full"
        />
      </div>

      {/* Search Button - Mobile */}
      <div className="mt-4 lg:hidden">
        <Button onClick={handleSearch} className="w-full">
          <Search className="mr-2 h-4 w-4" />
          Tim kiem
        </Button>
      </div>
    </div>
  );
}
