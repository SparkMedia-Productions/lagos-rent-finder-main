
'use client';

import { useRouter, useParams } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { properties, locations, apartmentTypes } from '@/lib/data';
import { ArrowLeft, Trash2, Upload } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useEffect, useState, useRef } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { fileToBase64 } from '@/lib/utils';

const propertySchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  location: z.string().min(1, 'Location is required'),
  price: z.coerce.number().min(10000, 'Price must be at least 10,000'),
  apartmentType: z.string().min(1, 'Apartment type is required'),
  amenities: z.string().min(3, 'Amenities must be at least 3 characters'),
  proximityToPublicTransportation: z.string().optional(),
  proximityToLandmarks: z.string().optional(),
  images: z.array(z.string()).min(1, 'Please upload at least one image'),
});

type PropertyFormValues = z.infer<typeof propertySchema>;

export default function EditPropertyPage() {
  const router = useRouter();
  const params = useParams();
  const { toast } = useToast();
  const propertyId = params.id as string;
  
  // This is a temporary solution for the prototype to reflect changes.
  // In a real app, you would fetch and update data from a database.
  const property = properties.find(p => p.id === propertyId);

  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues: {
      title: '',
      description: '',
      location: '',
      price: 0,
      apartmentType: '',
      amenities: '',
      proximityToPublicTransportation: '',
      proximityToLandmarks: '',
      images: [],
    },
  });

  useEffect(() => {
    if (property) {
      const initialImageUrls = property.imageIds
        .map(id => {
          if (id.startsWith('data:')) return id;
          return PlaceHolderImages.find(img => img.id === id)?.imageUrl;
        })
        .filter((url): url is string => !!url);
      
      setImagePreviews(initialImageUrls);
      
      reset({
        title: property.title,
        description: property.description,
        location: property.location,
        price: property.price,
        apartmentType: property.apartmentType,
        amenities: property.amenities,
        proximityToPublicTransportation: property.proximityToPublicTransportation,
        proximityToLandmarks: property.proximityToLandmarks,
        images: initialImageUrls,
      });
    }
  }, [property, reset]);

  if (!property) {
    notFound();
  }
  
  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newImagePromises = Array.from(files).map(file => fileToBase64(file));
      const base64Images = await Promise.all(newImagePromises);
      const allImages = [...(control._formValues.images || []), ...base64Images];
      setImagePreviews(allImages);
      setValue('images', allImages, { shouldValidate: true });
    }
  };

  const removeImage = (index: number) => {
    const newPreviews = [...imagePreviews];
    newPreviews.splice(index, 1);
    setImagePreviews(newPreviews);
    setValue('images', newPreviews, { shouldValidate: true });
  };

  const onSubmit = (data: PropertyFormValues) => {
    console.log('Updated Property Data:', data);
    
    // In a real app, this would be an API call to update the database.
    // For this prototype, we'll just modify the in-memory array.
    const propertyIndex = properties.findIndex(p => p.id === propertyId);
    if (propertyIndex !== -1 && property) {
        properties[propertyIndex] = {
            ...property,
            ...data,
            imageIds: data.images, // Use the new base64 URIs
        };
    }

    toast({
      title: 'Property Updated',
      description: `The property "${data.title}" has been successfully updated.`,
    });
    router.push('/admin');
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="icon" asChild>
          <Link href="/admin">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Edit Property</h1>
          <p className='text-muted-foreground truncate max-w-sm'>{property.title}</p>
        </div>
      </div>
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Property Title</Label>
              <Controller
                name="title"
                control={control}
                render={({ field }) => <Input id="title" {...field} />}
              />
              {errors.title && <p className="text-sm font-medium text-destructive">{errors.title.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Controller
                  name="location"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a location" />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((loc) => (
                          <SelectItem key={loc} value={loc}>
                            {loc}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.location && <p className="text-sm font-medium text-destructive">{errors.location.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="apartmentType">Apartment Type</Label>
                <Controller
                  name="apartmentType"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an apartment type" />
                      </SelectTrigger>
                      <SelectContent>
                        {apartmentTypes.map((type) => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.apartmentType && <p className="text-sm font-medium text-destructive">{errors.apartmentType.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price (per year)</Label>
              <Controller
                name="price"
                control={control}
                render={({ field }) => <Input id="price" type="number" {...field} />}
              />
              {errors.price && <p className="text-sm font-medium text-destructive">{errors.price.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Controller
                name="description"
                control={control}
                render={({ field }) => <Textarea id="description" rows={5} {...field} />}
              />
              {errors.description && <p className="text-sm font-medium text-destructive">{errors.description.message}</p>}
            </div>

            <div className="space-y-4">
              <Label>Property Images</Label>
              <Card className="border-2 border-dashed">
                <CardContent className="p-6 text-center">
                  <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                   <p className="mt-4 text-sm text-muted-foreground">
                    Drag and drop files here, or click to browse.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-4"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Browse Files
                  </Button>
                  <Input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </CardContent>
              </Card>
              {errors.images && <p className="text-sm font-medium text-destructive">{errors.images.message}</p>}
              
              {imagePreviews.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                  {imagePreviews.map((src, index) => (
                    <div key={src} className="relative group">
                      <Image
                        src={src}
                        alt={`Preview ${index + 1}`}
                        width={200}
                        height={150}
                        className="aspect-[4/3] object-cover w-full rounded-md"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeImage(index)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="amenities">Amenities (comma-separated)</Label>
              <Controller
                name="amenities"
                control={control}
                render={({ field }) => <Input id="amenities" placeholder="e.g. 24/7 Power, AC, Security" {...field} />}
              />
              {errors.amenities && <p className="text-sm font-medium text-destructive">{errors.amenities.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="proximityToPublicTransportation">Proximity to Public Transport</Label>
                <Controller
                  name="proximityToPublicTransportation"
                  control={control}
                  render={({ field }) => <Input id="proximityToPublicTransportation" {...field} value={field.value ?? ''} />}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="proximityToLandmarks">Proximity to Landmarks</Label>
                <Controller
                  name="proximityToLandmarks"
                  control={control}
                  render={({ field }) => <Input id="proximityToLandmarks" {...field} value={field.value ?? ''} />}
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
