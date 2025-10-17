
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { properties } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { InquiryForm } from '@/components/InquiryForm';
import { SummaryGenerator } from '@/components/SummaryGenerator';
import { MapPin, Building2, Tag, CheckCircle } from 'lucide-react';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = properties.find(p => p.id === params.id);

  if (!property) {
    notFound();
  }

  const images = property.imageIds
    .map(id => {
      if (id.startsWith('data:')) {
        return {
          id: id,
          imageUrl: id,
          description: 'Uploaded image',
          imageHint: 'uploaded'
        };
      }
      return PlaceHolderImages.find(img => img.id === id);
    })
    .filter((img): img is ImagePlaceholder => !!img);


  const amenities = property.amenities.split(',').map(item => item.trim());

  return (
    <div className="container py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Image Carousel */}
          <Card className="overflow-hidden mb-8">
             <Carousel className="w-full">
              <CarouselContent>
                {images.length > 0 ? (
                  images.map((image, index) => (
                    <CarouselItem key={image.id}>
                      <div className="aspect-video relative w-full overflow-hidden">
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
                    <div className="aspect-video relative w-full bg-muted flex items-center justify-center">
                        <span className="text-muted-foreground">No Image Available</span>
                    </div>
                  </CarouselItem>
                )}
              </CarouselContent>
              {images.length > 1 && (
                <>
                  <CarouselPrevious className="absolute left-4" />
                  <CarouselNext className="absolute right-4" />
                </>
              )}
            </Carousel>
          </Card>

          {/* Property Details */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-headline font-bold">{property.title}</h1>
                    <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                        <MapPin className="h-5 w-5" />
                        <span>{property.location}</span>
                    </div>
                </div>
                <Badge variant={property.status === 'Available' ? 'default' : 'destructive'} className="text-base px-4 py-1 self-start">
                    {property.status}
                </Badge>
            </div>
            
            <Separator />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 rounded-lg bg-card">
                    <p className="text-sm text-muted-foreground">Price</p>
                    <p className="font-bold text-lg text-primary">{formatPrice(property.price)}/yr</p>
                </div>
                <div className="p-4 rounded-lg bg-card">
                    <p className="text-sm text-muted-foreground">Type</p>
                    <p className="font-bold text-lg">{property.apartmentType}</p>
                </div>
                <div className="p-4 rounded-lg bg-card">
                    <p className="text-sm text-muted-foreground">Landmarks</p>
                    <p className="font-bold text-lg truncate">{property.proximityToLandmarks}</p>
                </div>
                <div className="p-4 rounded-lg bg-card">
                    <p className="text-sm text-muted-foreground">Transport</p>
                    <p className="font-bold text-lg truncate">{property.proximityToPublicTransportation}</p>
                </div>
            </div>

            <div>
              <h2 className="text-2xl font-headline font-semibold mb-4">Description</h2>
              <p className="text-foreground/80 leading-relaxed">{property.description}</p>
            </div>
            
            <div>
              <h2 className="text-2xl font-headline font-semibold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span>{amenity}</span>
                    </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-8 sticky top-24 self-start">
            <SummaryGenerator property={property} />
            <InquiryForm />
        </div>
      </div>
    </div>
  );
}
