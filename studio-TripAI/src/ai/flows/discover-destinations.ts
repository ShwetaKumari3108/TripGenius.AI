
'use server';
/**
 * @fileOverview A Genkit flow for discovering Indian destinations.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { callPythonApi, isPythonApiEnabled } from '@/lib/python-api';

const DiscoverDestinationsInputSchema = z.object({
  travelInterests: z
    .string()
    .describe("A comma-separated list of the user's travel interests (e.g., 'hills, spirituality, history')."),
  desiredAtmosphere: z
    .string()
    .describe("The desired atmosphere (e.g., 'calm, vibrant, royal')."),
});
export type DiscoverDestinationsInput = z.infer<typeof DiscoverDestinationsInputSchema>;

const DestinationRecommendationSchema = z.object({
  destinationName: z.string().describe('The name of the recommended Indian destination.'),
  description: z.string().describe('A brief overview of the destination.'),
  category: z.enum(['Hidden Gem', 'Popular Landmark']).describe('Whether the destination is a hidden gem or a popular landmark.'),
  whyRecommended: z.string().describe("Why this Indian spot matches preferences."),
  pointsOfInterest: z.array(z.string()).describe('Local attractions.'),
});

const DiscoverDestinationsOutputSchema = z.object({
  recommendations: z.array(DestinationRecommendationSchema).describe('Recommended Indian travel destinations.'),
});
export type DiscoverDestinationsOutput = z.infer<typeof DiscoverDestinationsOutputSchema>;

export async function discoverDestinations(
  input: DiscoverDestinationsInput
): Promise<DiscoverDestinationsOutput> {
  if (isPythonApiEnabled()) {
    return callPythonApi<DiscoverDestinationsOutput>('/api/discover', input);
  }
  return discoverDestinationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'discoverDestinationsPrompt',
  input: { schema: DiscoverDestinationsInputSchema },
  output: { schema: DiscoverDestinationsOutputSchema },
  prompt: `You are an expert Indian travel agent.
Recommend 3-5 suitables travel destinations EXCLUSIVELY within India.
Consider diverse regions (Himalayas, Coastal, Deserts, North East).
Clearly categorize as 'Hidden Gem' or 'Popular Landmark'.

User's Interests: {{{travelInterests}}}
Desired Atmosphere: {{{desiredAtmosphere}}}`,
});

const discoverDestinationsFlow = ai.defineFlow(
  {
    name: 'discoverDestinationsFlow',
    inputSchema: DiscoverDestinationsInputSchema,
    outputSchema: DiscoverDestinationsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
