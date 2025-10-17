'use server';
/**
 * @fileOverview AI-powered summarization of property listings.
 *
 * - summarizePropertyListing - A function that takes property details and returns a concise summary.
 * - SummarizePropertyListingInput - The input type for the summarizePropertyListing function.
 * - SummarizePropertyListingOutput - The return type for the summarizePropertyListing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePropertyListingInputSchema = z.object({
  title: z.string().describe('Title of the property listing.'),
  description: z.string().describe('Full description of the property.'),
  location: z.string().describe('Location of the property (e.g., Ikeja, Lekki).'),
  price: z.number().describe('Price of the property per year (in ₦).'),
  apartmentType: z.string().describe('Type of apartment (e.g., self-contained, 1-bedroom).'),
  amenities: z.string().describe('A list of amenities that the property has.'),
  proximityToPublicTransportation: z.string().describe('How close the property is to public transport.'),
  proximityToLandmarks: z.string().describe('Nearby landmarks.'),
});
export type SummarizePropertyListingInput = z.infer<typeof SummarizePropertyListingInputSchema>;

const SummarizePropertyListingOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the property listing.'),
});
export type SummarizePropertyListingOutput = z.infer<typeof SummarizePropertyListingOutputSchema>;

export async function summarizePropertyListing(input: SummarizePropertyListingInput): Promise<SummarizePropertyListingOutput> {
  return summarizePropertyListingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizePropertyListingPrompt',
  input: {schema: SummarizePropertyListingInputSchema},
  output: {schema: SummarizePropertyListingOutputSchema},
  prompt: `You are an AI assistant designed to create concise and engaging summaries of property listings in Lagos, Nigeria.

  Given the following details about a property, create a summary that highlights its key features, benefits, and unique selling points.
  The summary should be no more than 150 words.

  Consider including details about:
  - Location
  - Price
  - Apartment type
  - Key amenities
  - Proximity to public transportation (if applicable, {{{proximityToPublicTransportation}}})
  - Proximity to landmarks (if applicable, {{{proximityToLandmarks}}})

  Property Title: {{{title}}}
  Description: {{{description}}}
  Location: {{{location}}}
  Price: ₦{{{price}}} per year
  Apartment Type: {{{apartmentType}}}
  Amenities: {{{amenities}}}

  Summary:`,
});

const summarizePropertyListingFlow = ai.defineFlow(
  {
    name: 'summarizePropertyListingFlow',
    inputSchema: SummarizePropertyListingInputSchema,
    outputSchema: SummarizePropertyListingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
