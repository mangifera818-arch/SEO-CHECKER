'use server';

/**
 * @fileOverview AI-powered SEO element generator for YouTube videos.
 *
 * - generateSeoElements - Generates SEO-optimized titles, descriptions, tags, and chapter outlines.
 * - GenerateSeoElementsInput - Input type for the generateSeoElements function.
 * - GenerateSeoElementsOutput - Return type for the generateSeoElements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSeoElementsInputSchema = z.object({
  topicKeywords: z
    .string()
    .describe('Comma-separated keywords related to the video topic.'),
  targetAudience: z
    .string()
    .describe('Description of the target audience for the video.'),
});
export type GenerateSeoElementsInput = z.infer<typeof GenerateSeoElementsInputSchema>;

const GenerateSeoElementsOutputSchema = z.object({
  titleOptions: z
    .array(z.string())
    .describe('Array of SEO-optimized title options (≤70 chars).'),
  description: z
    .string()
    .describe('SEO-optimized video description (150–300 words) with 3–5 hashtags.'),
  keywordTags: z
    .string()
    .describe('Comma-separated keyword tags (15–20 keywords).'),
  chapterOutline: z
    .string()
    .describe('Chapter outline with timestamps as placeholders.'),
});
export type GenerateSeoElementsOutput = z.infer<typeof GenerateSeoElementsOutputSchema>;

export async function generateSeoElements(input: GenerateSeoElementsInput): Promise<GenerateSeoElementsOutput> {
  return generateSeoElementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSeoElementsPrompt',
  input: {schema: GenerateSeoElementsInputSchema},
  output: {schema: GenerateSeoElementsOutputSchema},
  prompt: `You are an expert SEO specialist for YouTube videos. Given the topic keywords and target audience, generate the following SEO elements:

- 5 title options (≤70 characters each)
- A video description (150–300 words) with 3–5 relevant hashtags
- 15–20 comma-separated keyword tags
- A chapter outline with timestamps as placeholders

Topic Keywords: {{{topicKeywords}}}
Target Audience: {{{targetAudience}}}

Ensure the generated content is engaging, SEO-friendly, and tailored to the target audience.

Output:
Titles:`, // Ensure the output is well-formatted and follows the specified guidelines.
});

const generateSeoElementsFlow = ai.defineFlow(
  {
    name: 'generateSeoElementsFlow',
    inputSchema: GenerateSeoElementsInputSchema,
    outputSchema: GenerateSeoElementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
