
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Building2, Tag } from 'lucide-react';
import type { Property } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const images = property.imageIds
    .map((id) => {
      if (id.startsWith('data:')) {
        return {
          id: id,
          imageUrl: id,
          description: 'Uploaded image',
          imageHint: 'uploaded'
        };
      }
      return PlaceHolderImages.find((img) => img.id === id);
    })
    .filter((img): img is ImagePlaceholder => !!img);

  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 duration-300">
      <Link href={`/listings/${property.id}`} className="block">
        <CardContent className="p-0">
          <div className="relative">
            <Carousel className="w-full">
              <CarouselContent>
                {images.length > 0 ? (
                  images.map((image, index) => (
                    <CarouselItem key={image.id}>
                      <div className="aspect-[4/3] relative w-full overflow-hidden">
                        <Image
                          src={image!.imageUrl}
                          alt={image!.description}
                          fill
                          className="object-cover"
                          data-ai-hint={image!.imageHint}
                        />
                      </div>
                    </CarouselItem>
                  ))
                ) : (
                  <CarouselItem>
                    <div className="aspect-[4/3] relative w-full bg-muted flex items-center justify-center">
                        <span className="text-muted-foreground">No Image</span>
                    </div>
                  </CarouselItem>
                )}
              </CarouselContent>
              {images.length > 1 && (
                  <>
                    <CarouselPrevious className="absolute left-2" />
                    <CarouselNext className="absolute right-2" />
                  </>
              )}
            </Carousel>
             <Badge variant={property.status === 'Available' ? 'default' : 'destructive'} className="absolute top-3 right-3 bg-primary/90 text-primary-foreground backdrop-blur-sm">
              {property.status}
            </Badge>
          </div>
          <div className="p-4 space-y-3">
            <h3 className="text-lg font-headline font-semibold truncate" title={property.title}>
              {property.title}
            </h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{property.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-primary" />
                <span>{property.apartmentType}</span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-primary" />
                    <span className="text-lg font-bold text-foreground">{formatPrice(property.price)}</span>
                </div>
                <span className="text-xs text-muted-foreground">per year</span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
