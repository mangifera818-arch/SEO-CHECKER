'use server';

/**
 * @fileOverview AI-powered YouTube channel health auditor.
 *
 * - performChannelAudit - Simulates a comprehensive audit of a YouTube channel.
 * - PerformChannelAuditInput - Input type for the performChannelAudit function.
 * - PerformChannelAuditOutput - Return type for the performChannelAudit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PerformChannelAuditInputSchema = z.object({
  youtubeChannelId: z
    .string()
    .describe('The ID of the YouTube channel to audit.'),
});
export type PerformChannelAuditInput = z.infer<typeof PerformChannelAuditInputSchema>;

const PerformChannelAuditOutputSchema = z.object({
  healthScore: z
    .number()
    .describe(
      'An overall channel health score from 0 to 100, where 100 is excellent.'
    ),
  contentAnalysis: z.object({
    consistency: z.string().describe('Feedback on content posting consistency.'),
    videoTitles: z
      .string()
      .describe('Analysis of video title quality and SEO.'),
    thumbnails: z
      .string()
      .describe('Analysis of thumbnail effectiveness and branding.'),
  }),
  seoAnalysis: z.object({
    keywordUsage: z.string().describe('Evaluation of keyword usage in titles and descriptions.'),
    descriptionQuality: z
      .string()
      .describe('Assessment of video description quality.'),
    tagUsage: z.string().describe('Feedback on the use of tags.'),
  }),
  audienceEngagement: z.object({
    communityInteraction: z
      .string()
      .describe('Analysis of community tab usage and comment interaction.'),
    ctaEffectiveness: z
      .string()
      .describe('Evaluation of calls-to-action in videos.'),
  }),
  recommendations: z
    .array(z.string())
    .describe('A list of actionable recommendations for channel improvement.'),
});
export type PerformChannelAuditOutput = z.infer<typeof PerformChannelAuditOutputSchema>;

export async function performChannelAudit(
  input: PerformChannelAuditInput
): Promise<PerformChannelAuditOutput> {
  return performChannelAuditFlow(input);
}

const prompt = ai.definePrompt({
  name: 'performChannelAuditPrompt',
  input: {schema: PerformChannelAuditInputSchema},
  output: {schema: PerformChannelAuditOutputSchema},
  prompt: `You are a YouTube growth expert. A user wants a health audit for their channel.
Given their channel ID, provide a comprehensive analysis. The user understands this is a simulation based on typical channel metrics.

Channel ID: {{{youtubeChannelId}}}

Generate a realistic and detailed audit covering:
- An overall health score (0-100).
- Content Analysis (consistency, titles, thumbnails).
- SEO Analysis (keywords, descriptions, tags).
- Audience Engagement (community interaction, CTAs).
- A list of 3-5 actionable recommendations.

Make your analysis insightful and your recommendations practical.`,
});

const performChannelAuditFlow = ai.defineFlow(
  {
    name: 'performChannelAuditFlow',
    inputSchema: PerformChannelAuditInputSchema,
    outputSchema: PerformChannelAuditOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
