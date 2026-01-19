'use server';

/**
 * @fileOverview A flow that generates a recipe for a given meal item.
 * 
 * - generateRecipe - A function that generates a recipe.
 * - GenerateRecipeInput - The input type for the generateRecipe function.
 * - GenerateRecipeOutput - The return type for the generateRecipe function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateRecipeInputSchema = z.object({
  mealItem: z.string().describe('The name of the meal item to generate a recipe for.'),
});
export type GenerateRecipeInput = z.infer<typeof GenerateRecipeInputSchema>;

const GenerateRecipeOutputSchema = z.object({
  ingredients: z.array(z.string()).describe('List of ingredients for the recipe.'),
  instructions: z.array(z.string()).describe('Step-by-step instructions for the recipe.'),
});
export type GenerateRecipeOutput = z.infer<typeof GenerateRecipeOutputSchema>;

export async function generateRecipe(input: GenerateRecipeInput): Promise<GenerateRecipeOutput> {
  return generateRecipeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipePrompt',
  input: { schema: GenerateRecipeInputSchema },
  output: { schema: GenerateRecipeOutputSchema },
  prompt: `You are an expert chef aboard a self-sufficient space settlement. Resources are precious and must be used carefully. Your task is to create simple, resource-efficient recipes.

Given a meal item, generate a straightforward recipe suitable for this environment, assuming only basic, commonly available, and recyclable resources are on hand.

Meal Item: {{{mealItem}}}

Generate a recipe with ingredients and step-by-step instructions.`,
});

const generateRecipeFlow = ai.defineFlow(
  {
    name: 'generateRecipeFlow',
    inputSchema: GenerateRecipeInputSchema,
    outputSchema: GenerateRecipeOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
