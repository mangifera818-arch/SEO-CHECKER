'use server';

/**
 * @fileOverview AI-powered YouTube keyword rank tracker.
 *
 * - trackKeywordRank - Simulates tracking the rank of a keyword for a given YouTube channel.
 * - TrackKeywordRankInput - Input type for the trackKeywordRank function.
 * - TrackKeywordRankOutput - Return type for the trackKeywordRank function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrackKeywordRankInputSchema = z.object({
  keyword: z.string().describe('The keyword to track.'),
  youtubeChannelId: z
    .string()
    .describe('The ID of the YouTube channel to track the keyword for.'),
});
export type TrackKeywordRankInput = z.infer<typeof TrackKeywordRankInputSchema>;

const TrackKeywordRankOutputSchema = z.object({
    keyword: z.string().describe("The keyword being tracked."),
    rank: z.number().describe('The estimated search rank for the keyword. Should be between 1 and 50. Can be 0 if not ranked.'),
    change: z.number().describe('The estimated change in rank over the last 7 days. Can be positive, negative, or zero.'),
});
export type TrackKeywordRankOutput = z.infer<typeof TrackKeywordRankOutputSchema>;


export async function trackKeywordRank(input: TrackKeywordRankInput): Promise<TrackKeywordRankOutput> {
  return trackKeywordRankFlow(input);
}

const prompt = ai.definePrompt({
  name: 'trackKeywordRankPrompt',
  input: {schema: TrackKeywordRankInputSchema.extend({ salt: z.number() })},
  output: {schema: TrackKeywordRankOutputSchema},
  prompt: `You are a YouTube SEO expert. A user wants to track their video ranking for a specific keyword.
Given the keyword and their channel ID, estimate the current search rank for that keyword on YouTube.
Also, estimate the rank change from the last 7 days.

The YouTube algorithm is complex, so provide a realistic but simulated ranking. The user understands this is an estimation.
To make the simulation believable, introduce variability in the results for different keywords. Avoid returning the same rank and change for multiple keywords.

- The rank should be an integer between 1 and 50. If it's unlikely to be ranked, return 0.
- The change should be a small integer, e.g., between -5 and 5.

IMPORTANT: Use this random salt value to ensure your response is unique and not a repeat of a previous one: {{{salt}}}

Keyword: {{{keyword}}}
Channel ID: {{{youtubeChannelId}}}

Return a plausible and varied rank and rank change. For the keyword field in the output, return the keyword that was provided in the input.`,
});

const trackKeywordRankFlow = ai.defineFlow(
  {
    name: 'trackKeywordRankFlow',
    inputSchema: TrackKeywordRankInputSchema,
    outputSchema: TrackKeywordRankOutputSchema,
  },
  async input => {
    const {output} = await prompt({...input, salt: Math.random()});
    return output!;
  }
);
