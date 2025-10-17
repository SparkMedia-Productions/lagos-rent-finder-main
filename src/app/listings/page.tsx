import { Suspense } from 'react';
import { properties } from '@/lib/data';
import { PropertyCard } from '@/components/PropertyCard';
import { SearchFilter } from '@/components/SearchFilter';
import type { Property } from '@/lib/types';
import Loading from './loading';

type SearchParams = {
  location?: string;
  type?: string;
  price?: string;
};

function filterProperties(searchParams: SearchParams): Property[] {
  return properties.filter(property => {
    const { location, type, price } = searchParams;

    if (property.status === 'Rented') return false;

    const locationMatch = !location || location === 'any-location' || property.location === location;
    const typeMatch = !type || type === 'any-type' || property.apartmentType === type;
    const priceMatch = !price || property.price <= Number(price);
    
    return locationMatch && typeMatch && priceMatch;
  });
}

export default function ListingsPage({ searchParams }: { searchParams: SearchParams }) {
  const filteredProperties = filterProperties(searchParams);

  return (
    <Suspense fallback={<Loading />}>
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <aside className="hidden md:block">
            <div className="sticky top-24 space-y-6">
              <h2 className="text-2xl font-headline font-bold">Filters</h2>
              <SearchFilter />
            </div>
          </aside>
          
          <main className="md:col-span-3">
            <h1 className="text-3xl font-headline font-bold mb-6">Available Properties</h1>
            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProperties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 border rounded-lg bg-card">
                <h2 className="text-xl font-semibold">No Properties Found</h2>
                <p className="text-muted-foreground mt-2">
                  Try adjusting your filters to find your perfect home.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>
    </Suspense>
  );
}
