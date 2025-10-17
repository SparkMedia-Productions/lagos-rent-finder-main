'use client';

import { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import type { Property } from '@/lib/types';
import { generateSummary } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface SummaryGeneratorProps {
  property: Property;
}

export function SummaryGenerator({ property }: SummaryGeneratorProps) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setSummary(null);

    const propertyDetailsForAI = {
      title: property.title,
      description: property.description,
      location: property.location,
      price: property.price,
      apartmentType: property.apartmentType,
      amenities: property.amenities,
      proximityToPublicTransportation: property.proximityToPublicTransportation,
      proximityToLandmarks: property.proximityToLandmarks,
    };
    
    const result = await generateSummary(propertyDetailsForAI);

    if (result.success) {
      setSummary(result.summary!);
    } else {
      setError(result.message || 'An unknown error occurred.');
    }
    setIsLoading(false);
  };

  return (
    <Card className="bg-card/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="text-primary" />
          <span>AI-Powered Summary</span>
        </CardTitle>
        <CardDescription>
          Get a quick, AI-generated overview of this property's key features.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {summary && (
            <div className="space-y-4">
                <p className="text-sm text-foreground/90 whitespace-pre-wrap">{summary}</p>
                <Button variant="outline" size="sm" onClick={handleGenerate} disabled={isLoading}>
                    Regenerate
                </Button>
            </div>
        )}
        {error && <p className="text-sm text-destructive">{error}</p>}
        {!summary && !error && (
          <div className="text-center">
            <Button onClick={handleGenerate} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Summary'
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
