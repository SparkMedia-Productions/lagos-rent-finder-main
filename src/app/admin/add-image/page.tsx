'use client';

import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const imageSchema = z.object({
  description: z.string().min(5, 'Description must be at least 5 characters'),
  imageHint: z.string().min(3, 'AI Hint must be at least 3 characters'),
});

type ImageFormValues = z.infer<typeof imageSchema>;

export default function AddImagePage() {
  const router = useRouter();
  const { toast } = useToast();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ImageFormValues>({
    resolver: zodResolver(imageSchema),
    defaultValues: {
      description: '',
      imageHint: '',
    },
  });

  const onSubmit = (data: ImageFormValues) => {
    // In a real app, you would have a server action to:
    // 1. Generate a new unique ID
    // 2. Construct the new image object
    // 3. Read the existing placeholder-images.json
    // 4. Append the new image object to the array
    // 5. Write the updated JSON back to the file
    
    console.log('New Image Data:', data);
    
    toast({
      title: 'Image Added (Simulated)',
      description: `The image "${data.description}" has been added to the library.`,
    });
    
    // For this prototype, we just show a success message and redirect.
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
        <h1 className="text-2xl font-bold">Add New Property Image</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Image Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="description">Image Description</Label>
              <Controller
                name="description"
                control={control}
                render={({ field }) => <Input id="description" placeholder="e.g., Sunlit modern bedroom" {...field} />}
              />
              {errors.description && <p className="text-sm font-medium text-destructive">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageHint">AI Hint</Label>
              <Controller
                name="imageHint"
                control={control}
                render={({ field }) => <Input id="imageHint" placeholder="e.g., bright bedroom" {...field} />}
              />
              {errors.imageHint && <p className="text-sm font-medium text-destructive">{errors.imageHint.message}</p>}
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
              <Button type="submit">Add Image</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
