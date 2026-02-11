
'use server';

/**
 * @fileOverview Generates an initial draft of marketing copy for a landing page section given a prompt.
 *
 * - generateInitialDraft - A function that generates the initial draft.
 * - GenerateInitialDraftInput - The input type for the generateInitialDraft function.
 * - GenerateInitialDraftOutput - The return type for the generateInitialDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialDraftInputSchema = z.object({
  prompt: z
    .string()
    .describe('A detailed prompt describing the desired content for the landing page section.'),
});
export type GenerateInitialDraftInput = z.infer<typeof GenerateInitialDraftInputSchema>;

const GenerateInitialDraftOutputSchema = z.object({
  draftContent: z
    .string()
    .describe('The generated marketing copy draft for the landing page section.'),
});
export type GenerateInitialDraftOutput = z.infer<typeof GenerateInitialDraftOutputSchema>;

export async function generateInitialDraft(input: GenerateInitialDraftInput): Promise<GenerateInitialDraftOutput> {
  return generateInitialDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialDraftPrompt',
  input: {schema: GenerateInitialDraftInputSchema},
  output: {schema: GenerateInitialDraftOutputSchema},
  prompt: `You are a marketing expert specializing in creating high-converting landing page copy.
  Based on the prompt, generate an initial draft of content for a specific section of the Poutreach.com landing page, which focuses on Poutreach LLMs.

  Prompt: {{{prompt}}}
  `,
});

const generateInitialDraftFlow = ai.defineFlow(
  {
    name: 'generateInitialDraftFlow',
    inputSchema: GenerateInitialDraftInputSchema,
    outputSchema: GenerateInitialDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
