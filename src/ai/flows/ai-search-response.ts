'use server';

/**
 * @fileOverview A flow for providing AI-powered search responses.
 *
 * - provideAISearchResponse - A function that takes a search query and returns an AI-generated response.
 * - AISearchResponseInput - The input type for the provideAISearchResponse function.
 * - AISearchResponseOutput - The return type for the provideAISearchResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISearchResponseInputSchema = z.object({
  query: z.string().describe('The search query entered by the user.'),
});
export type AISearchResponseInput = z.infer<typeof AISearchResponseInputSchema>;

const AISearchResponseOutputSchema = z.object({
  response: z.string().describe('The AI-generated search response.'),
});
export type AISearchResponseOutput = z.infer<typeof AISearchResponseOutputSchema>;

export async function provideAISearchResponse(input: AISearchResponseInput): Promise<AISearchResponseOutput> {
  return aiSearchResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSearchResponsePrompt',
  input: {schema: AISearchResponseInputSchema},
  output: {schema: AISearchResponseOutputSchema},
  prompt: `You are a search assistant for CityFix AI, a platform connecting users with home repair services and spare parts in India. Respond to the user's query with relevant information about services, products, or local technicians.

Query: {{{query}}}
`,
});

const aiSearchResponseFlow = ai.defineFlow(
  {
    name: 'aiSearchResponseFlow',
    inputSchema: AISearchResponseInputSchema,
    outputSchema: AISearchResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
