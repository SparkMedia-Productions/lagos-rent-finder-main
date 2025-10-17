
'use server';

import { z } from 'zod';
import { summarizePropertyListing, type SummarizePropertyListingInput } from '@/ai/flows/ai-summarize-property-listing';
import { revalidatePath } from 'next/cache';

const InquirySchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    email: z.string().email({ message: "Please enter a valid email address." }),
    message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export async function submitInquiry(prevState: any, formData: FormData) {
  const validatedFields = InquirySchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your inputs.',
      success: false,
    };
  }
  
  // Simulate API call or email sending
  console.log('New Inquiry Submitted:', validatedFields.data);
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  revalidatePath('/'); // Or a more specific path
  return { success: true, message: 'Your inquiry has been sent successfully!' };
}

export async function generateSummary(property: SummarizePropertyListingInput) {
    try {
        const result = await summarizePropertyListing(property);
        return { success: true, summary: result.summary };
    } catch (error) {
        console.error('AI Summary Generation Failed:', error);
        return { success: false, message: 'Failed to generate summary. Please try again later.' };
    }
}
