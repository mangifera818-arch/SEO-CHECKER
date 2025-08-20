'use server';

/**
 * @fileOverview AI-powered keyword explorer.
 *
 * - exploreKeywords - Generates a list of related keywords with search volume and difficulty.
 * - ExploreKeywordsInput - Input type for the exploreKeywords function.
 * - ExploreKeywordsOutput - Return type for the exploreKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExploreKeywordsInputSchema = z.object({
  topic: z.string().describe('The topic to explore for keywords.'),
});
export type ExploreKeywordsInput = z.infer<typeof ExploreKeywordsInputSchema>;

const KeywordSuggestionSchema = z.object({
    keyword: z.string().describe("The suggested keyword."),
    volume: z.string().describe('The estimated monthly search volume (e.g., "12.1K", "5.4M").'),
    difficulty: z.enum(["Easy", "Medium", "Hard"]).describe('The estimated difficulty to rank for this keyword.'),
});

const ExploreKeywordsOutputSchema = z.object({
    suggestions: z.array(KeywordSuggestionSchema).describe("A list of 10-15 keyword suggestions.")
});
export type ExploreKeywordsOutput = z.infer<typeof ExploreKeywordsOutputSchema>;


export async function exploreKeywords(input: ExploreKeywordsInput): Promise<ExploreKeywordsOutput> {
  return exploreKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'exploreKeywordsPrompt',
  input: {schema: ExploreKeywordsInputSchema},
  output: {schema: ExploreKeywordsOutputSchema},
  prompt: `You are a YouTube SEO expert who helps creators find the best keywords for their videos.
A user has provided a topic and wants a list of 10 to 15 related keywords.

For each keyword, provide a realistic but simulated monthly search volume and a difficulty rating (Easy, Medium, or Hard).
The user understands this is an estimation.

Topic: {{{topic}}}

Return a list of keyword suggestions.`,
});

const exploreKeywordsFlow = ai.defineFlow(
  {
    name: 'exploreKeywordsFlow',
    inputSchema: ExploreKeywordsInputSchema,
    outputSchema: ExploreKeywordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
