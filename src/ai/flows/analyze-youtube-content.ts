'use server';
/**
 * @fileOverview An AI agent for analyzing YouTube content (videos or channels).
 *
 * - analyzeYoutubeContent - A function that handles the YouTube content analysis process.
 * - AnalyzeYoutubeContentInput - The input type for the analyzeYoutubeContent function.
 * - AnalyzeYoutubeContentOutput - The return type for the analyzeYoutubeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeYoutubeContentInputSchema = z.object({
  source: z.string().describe('The URL of the YouTube video or channel.'),
});
export type AnalyzeYoutubeContentInput = z.infer<
  typeof AnalyzeYoutubeContentInputSchema
>;

const VideoAnalysisSchema = z.object({
  type: z.literal('video'),
  title: z.string().describe('The title of the video.'),
  description: z.string().describe('The full description of the video.'),
  seoAnalysis: z
    .string()
    .describe(
      'An expert SEO analysis of the video, including suggestions for improvement.'
    ),
  bestKeywords: z
    .array(z.string())
    .describe('A list of the most effective keywords for this video.'),
});

const ChannelAnalysisSchema = z.object({
  type: z.literal('channel'),
  channelName: z.string().describe('The name of the channel.'),
  description: z.string().describe('The description of the channel.'),
  contentNiche: z.string().describe('The primary content niche of the channel.'),
  seoAnalysis: z
    .string()
    .describe(
      "An expert SEO analysis of the channel's overall strategy, branding, and content."
    ),
});

const AnalyzeYoutubeContentOutputSchema = z.discriminatedUnion('type', [
  VideoAnalysisSchema,
  ChannelAnalysisSchema,
]);

export type AnalyzeYoutubeContentOutput = z.infer<
  typeof AnalyzeYoutubeContentOutputSchema
>;

export async function analyzeYoutubeContent(
  input: AnalyzeYoutubeContentInput
): Promise<AnalyzeYoutubeContentOutput> {
  return analyzeYoutubeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeYoutubeContentPrompt',
  input: {schema: AnalyzeYoutubeContentInputSchema},
  output: {schema: AnalyzeYoutubeContentOutputSchema},
  prompt: `You are an expert YouTube SEO analyst. A user has provided a URL to a YouTube video or channel.

Analyze the content based on the provided URL and determine if it's a video or a channel.

- If it is a video, provide its title, a detailed description, a comprehensive SEO analysis with actionable feedback, and a list of the best keywords.
- If it is a channel, provide its name, description, content niche, and an overall SEO analysis of its strategy.

Source URL: {{{source}}}

Generate a plausible analysis based on the URL. You must determine if it is a video or channel and output the corresponding structured data.`,
});

const analyzeYoutubeContentFlow = ai.defineFlow(
  {
    name: 'analyzeYoutubeContentFlow',
    inputSchema: AnalyzeYoutubeContentInputSchema,
    outputSchema: AnalyzeYoutubeContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
