// src/ai/flows/personalize-demo-request-responses.ts
'use server';

/**
 * @fileOverview A Genkit flow for personalizing responses to demo requests based on company and industry.
 *
 * - personalizeDemoResponse - A function that personalizes demo request responses.
 * - PersonalizeDemoResponseInput - The input type for the personalizeDemoResponse function.
 * - PersonalizeDemoResponseOutput - The return type for the personalizeDemoResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeDemoResponseInputSchema = z.object({
  companyName: z.string().describe('The name of the company requesting the demo.'),
  industry: z.string().describe('The industry of the company requesting the demo.'),
  requestDetails: z.string().describe('Additional details provided in the demo request.'),
});
export type PersonalizeDemoResponseInput = z.infer<typeof PersonalizeDemoResponseInputSchema>;

const PersonalizeDemoResponseOutputSchema = z.object({
  personalizedResponse: z.string().describe('A personalized response to the demo request.'),
});
export type PersonalizeDemoResponseOutput = z.infer<typeof PersonalizeDemoResponseOutputSchema>;

export async function personalizeDemoResponse(input: PersonalizeDemoResponseInput): Promise<PersonalizeDemoResponseOutput> {
  return personalizeDemoResponseFlow(input);
}

const personalizeDemoResponsePrompt = ai.definePrompt({
  name: 'personalizeDemoResponsePrompt',
  input: {schema: PersonalizeDemoResponseInputSchema},
  output: {schema: PersonalizeDemoResponseOutputSchema},
  prompt: `You are a sales expert specializing in writing personalized responses to demo requests.

  Based on the company name, industry, and request details, generate a personalized response that addresses the specific needs and interests of the requester.

  Company Name: {{{companyName}}}
  Industry: {{{industry}}}
  Request Details: {{{requestDetails}}}

  Personalized Response: `,
});

const personalizeDemoResponseFlow = ai.defineFlow(
  {
    name: 'personalizeDemoResponseFlow',
    inputSchema: PersonalizeDemoResponseInputSchema,
    outputSchema: PersonalizeDemoResponseOutputSchema,
  },
  async input => {
    const {output} = await personalizeDemoResponsePrompt(input);
    return output!;
  }
);
