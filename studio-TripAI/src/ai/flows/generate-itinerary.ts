
'use server';
/**
 * @fileOverview A Genkit flow for generating India-specific itineraries.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {callPythonApi, isPythonApiEnabled} from '@/lib/python-api';

const GenerateItineraryInputSchema = z.object({
  destination: z.string().describe('The Indian destination (e.g., "Munnar, Kerala").'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('Start date YYYY-MM-DD.'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('End date YYYY-MM-DD.'),
  interests: z.string().describe('Interests (e.g., "temples, nature, street food").'),
  budget: z.string().describe('Budget in INR context (e.g., "backpacker", "luxury").'),
  travelers: z.number().int().positive().describe('Number of travelers.'),
});
export type GenerateItineraryInput = z.infer<typeof GenerateItineraryInputSchema>;

const GenerateItineraryOutputSchema = z.object({
  tripName: z.string().describe('A creative name for the Indian trip.'),
  overview: z.string().describe('Summary considering local weather and transport.'),
  days: z.array(
    z.object({
      dayNumber: z.number().int().positive(),
      date: z.string(),
      theme: z.string(),
      activities: z.array(
        z.object({
          time: z.string(),
          description: z.string(),
          location: z.string(),
          notes: z.string().optional(),
        })
      ),
    })
  ),
  hotelSuggestions: z.array(z.object({
    name: z.string(),
    description: z.string(),
    priceRange: z.string(),
    area: z.string()
  })).describe('List of recommended hotels nearby.'),
});
export type GenerateItineraryOutput = z.infer<typeof GenerateItineraryOutputSchema>;

export async function generateItinerary(input: GenerateItineraryInput): Promise<GenerateItineraryOutput> {
  if (isPythonApiEnabled()) {
    return callPythonApi<GenerateItineraryOutput>('/api/itinerary', input);
  }
  return generateItineraryFlow(input);
}

const generateItineraryPrompt = ai.definePrompt({
  name: 'generateItineraryPrompt',
  input: { schema: GenerateItineraryInputSchema },
  output: { schema: GenerateItineraryOutputSchema },
  prompt: `You are TripGeniusAI, an expert on Indian tourism. Create a detailed itinerary for a trip in India.

CRITICAL INSTRUCTIONS:
1. DO NOT include any flight bookings, flight times, or air travel logistics. Assume the traveler is already at the destination or arriving by local means.
2. Focus heavily on:
   - Specific places to visit (Hidden gems and popular landmarks).
   - Authentic local experiences and things to do.
   - Local weather considerations for these specific dates in India.
   - Recommended hotels/stays nearby that match the budget (backpacker, mid-range, or luxury).
   - Local transportation like Rickshaws, E-Rickshaws, or local taxis.
3. Suggest authentic regional food and restaurants.

Context:
- Destination: {{{destination}}}
- Dates: {{{startDate}}} to {{{endDate}}}
- Budget Level: {{{budget}}}
- Travelers: {{{travelers}}}
- Interests: {{{interests}}}

Ensure all suggestions are real, practical, and culturally respectful for travel in India.`,
});

const generateItineraryFlow = ai.defineFlow(
  {
    name: 'generateItineraryFlow',
    inputSchema: GenerateItineraryInputSchema,
    outputSchema: GenerateItineraryOutputSchema,
  },
  async (input) => {
    const { output } = await generateItineraryPrompt(input);
    if (!output) throw new Error('Failed to generate itinerary.');
    return output;
  }
);
