'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { MapPin, Building2, Wallet, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent } from '@/components/ui/card';
import { formatPrice } from '@/lib/utils';
import { locations, apartmentTypes } from '@/lib/data';

const MAX_PRICE = 10000000;

export function SearchFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [apartmentType, setApartmentType] = useState(searchParams.get('type') || '');
  const [priceRange, setPriceRange] = useState([Number(searchParams.get('price')) || MAX_PRICE / 2]);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (location && location !== 'any-location') params.append('location', location);
    if (apartmentType && apartmentType !== 'any-type') params.append('type', apartmentType);
    params.append('price', priceRange[0].toString());
    router.push(`/listings?${params.toString()}`);
  };

  return (
    <Card className="w-full max-w-4xl shadow-lg">
      <CardContent className="p-4 md:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:gap-2">
          {/* Location */}
          <div className="flex flex-col gap-2">
             <div className="flex items-center gap-2 text-sm font-medium">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Location</span>
            </div>
            <Select onValueChange={setLocation} value={location}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Any location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any-location">Any location</SelectItem>
                {locations.map((loc) => (
                  <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Apartment Type */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Building2 className="h-4 w-4 text-primary" />
              <span>Apartment Type</span>
            </div>
            <Select onValueChange={setApartmentType} value={apartmentType}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Any type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any-type">Any type</SelectItem>
                {apartmentTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Price Range */}
          <div className="flex flex-col gap-2 md:col-span-2">
             <div className="flex items-center justify-between text-sm font-medium">
                <div className="flex items-center gap-2">
                    <Wallet className="h-4 w-4 text-primary" />
                    <span>Max Price</span>
                </div>
                <span className="font-semibold text-primary">{formatPrice(priceRange[0])}</span>
            </div>
            <Slider
              min={100000}
              max={MAX_PRICE}
              step={100000}
              value={priceRange}
              onValueChange={setPriceRange}
            />
          </div>

        </div>
        <div className="mt-4">
            <Button className="w-full" size="lg" onClick={handleSearch}>
                <Search className="mr-2 h-4 w-4"/>
                Find My Home
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
