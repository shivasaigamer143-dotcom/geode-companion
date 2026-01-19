'use server';
/**
 * @fileOverview AI meal planner that generates adaptive meal plans based on available resources,
 * user dietary restrictions and preferences, and the situational context within the space settlement.
 *
 * - generateAdaptiveMealPlan - A function that handles the meal plan generation process.
 * - GenerateAdaptiveMealPlanInput - The input type for the generateAdaptiveMealPlan function.
 * - GenerateAdaptiveMealPlanOutput - The return type for the generateAdaptiveMealPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { settlementStatus } from '@/lib/data';

const GenerateAdaptiveMealPlanInputSchema = z.object({
  availableResources: z
    .string()
    .describe('A list of available food resources in the space settlement.'),
  dietaryRestrictions: z
    .string()
    .describe(
      'The users dietary restrictions and preferences (e.g., vegetarian, gluten-free, allergies).'
    ),
  customRequest: z
    .string()
    .optional()
    .describe(
      'Any specific requests or preferences the user has for the meal plan.'
    ),
  age: z.number().describe('The age of the user.'),
  healthConditions: z.string().describe('The current health conditions of the user.'),
});
export type GenerateAdaptiveMealPlanInput = z.infer<
  typeof GenerateAdaptiveMealPlanInputSchema
>;

const MealSchema = z.object({
  title: z.string().describe('The name of the meal.'),
  items: z.array(z.string()).describe('A list of food items for the meal.'),
});

const GenerateAdaptiveMealPlanOutputSchema = z.object({
  breakfast: MealSchema,
  lunch: MealSchema,
  dinner: MealSchema,
});
export type GenerateAdaptiveMealPlanOutput = z.infer<
  typeof GenerateAdaptiveMealPlanOutputSchema
>;

export async function generateAdaptiveMealPlan(
  input: GenerateAdaptiveMealPlanInput
): Promise<GenerateAdaptiveMealPlanOutput> {
  return generateAdaptiveMealPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdaptiveMealPlanPrompt',
  input: {schema: z.object({
    availableResources: z.string(),
    dietaryRestrictions: z.string(),
    customRequest: z.string().optional(),
    situationalContext: z.string(),
    age: z.number(),
    healthConditions: z.string(),
  })},
  output: {schema: GenerateAdaptiveMealPlanOutputSchema},
  prompt: `You are an AI meal planning assistant in a space settlement.

Your task is to generate an adaptive and structured meal plan for a single day (breakfast, lunch, and dinner). You must consider all the provided context to create a suitable plan.

**Key Information:**
- **User's Age:** {{{age}}}
- **User's Health Conditions:** {{{healthConditions}}}
- **Available Food Resources:** {{{availableResources}}}
- **User's Dietary Restrictions:** {{{dietaryRestrictions}}}
- **Situational Context:** {{{situationalContext}}}
- **Custom Request:** {{{customRequest}}}

Based on all this information, generate the structured meal plan. Each meal should have a title and a list of items.`,
});

const generateAdaptiveMealPlanFlow = ai.defineFlow(
  {
    name: 'generateAdaptiveMealPlanFlow',
    inputSchema: GenerateAdaptiveMealPlanInputSchema,
    outputSchema: GenerateAdaptiveMealPlanOutputSchema,
  },
  async input => {
    const situationalContext = `Current settlement status: ${settlementStatus.map(s => `${s.label}: ${s.value}${s.unit}`).join(', ')}.`;
    const {output} = await prompt({...input, situationalContext});
    return output!;
  }
);
