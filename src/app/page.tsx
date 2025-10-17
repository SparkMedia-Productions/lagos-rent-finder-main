import Image from 'next/image';
import { properties } from '@/lib/data';
import { PropertyCard } from '@/components/PropertyCard';
import { SearchFilter } from '@/components/SearchFilter';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProperties = properties.filter(p => p.status === 'Available').slice(0, 6);
  const heroImage = PlaceHolderImages.find(img => img.id === 'img1');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full">
        {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 container mx-auto flex h-full flex-col items-center justify-center text-center text-white">
          <div className="absolute bottom-[-50px] md:bottom-[-70px] w-full px-4">
             <div className="relative z-20 flex flex-col items-center">
                 <div className="bg-background/80 backdrop-blur-sm p-6 rounded-t-lg text-foreground max-w-2xl">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold">
                        Your Next Home in Lagos, Without the Fees.
                    </h1>
                    <p className="mt-4 text-lg md:text-xl text-foreground/80">
                        No agent fees. No inspection fees. Just transparent renting.
                    </p>
                </div>
                <SearchFilter />
            </div>
          </div>
        </div>
      </section>

      {/* Spacer for search bar */}
      <div className="h-[140px] md:h-[120px]" />

      {/* Featured Properties Section */}
      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Featured Listings</h2>
            <p className="mt-2 text-muted-foreground">Handpicked properties available for you right now</p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/listings">
              <Button size="lg">
                View All Listings
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
