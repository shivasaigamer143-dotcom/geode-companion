'use server';

/**
 * @fileOverview A flow that determines whether a piece of news should be alerted to the user.
 *
 * - shouldAlert - A function that determines whether a piece of news should be alerted.
 * - ShouldAlertInput - The input type for the shouldAlert function.
 * - ShouldAlertOutput - The return type for the shouldAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ShouldAlertInputSchema = z.object({
  newsHeadline: z.string().describe('The headline of the news.'),
  newsContent: z.string().describe('The content of the news.'),
});
export type ShouldAlertInput = z.infer<typeof ShouldAlertInputSchema>;

const ShouldAlertOutputSchema = z.object({
  shouldAlert: z.boolean().describe('Whether the news should be alerted to the user.'),
  alertMessage: z.string().optional().describe('The message to be displayed in the alert, if any.'),
});
export type ShouldAlertOutput = z.infer<typeof ShouldAlertOutputSchema>;

export async function shouldAlert(input: ShouldAlertInput): Promise<ShouldAlertOutput> {
  return shouldAlertFlow(input);
}

const prompt = ai.definePrompt({
  name: 'shouldAlertPrompt',
  input: {schema: ShouldAlertInputSchema},
  output: {schema: ShouldAlertOutputSchema},
  prompt: `You are an AI assistant that determines whether a piece of news from a space colony should be alerted to the user.

  Consider the following factors when deciding whether to alert the user:
  - Urgency: Is the news time-sensitive?
  - Impact: Does the news affect the user directly or the colony as a whole?
  - Severity: How severe are the consequences of the event described in the news?
  - Relevance: Is the news relevant to the user's interests or responsibilities?

  News Headline: {{{newsHeadline}}}
  News Content: {{{newsContent}}}

  Based on the above information, determine whether the news should be alerted to the user.
  If the news should be alerted, provide a brief alert message.
`,
});

const shouldAlertFlow = ai.defineFlow(
  {
    name: 'shouldAlertFlow',
    inputSchema: ShouldAlertInputSchema,
    outputSchema: ShouldAlertOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
