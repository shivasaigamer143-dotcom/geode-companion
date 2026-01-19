'use server';

import { z } from 'zod';
import {
  generateAdaptiveMealPlan,
  GenerateAdaptiveMealPlanInput,
  GenerateAdaptiveMealPlanOutput,
} from '@/ai/flows/generate-adaptive-meal-plan';
import {
  generateRecipe,
  GenerateRecipeInput,
  GenerateRecipeOutput
} from '@/ai/flows/generate-recipe';
import { shouldAlert } from '@/ai/flows/colony-wide-alerts';
import { revalidatePath } from 'next/cache';

const mealPlanSchema = z.object({
  availableResources: z.string().min(10, 'Please list more resources.'),
  dietaryRestrictions: z.string().min(5, 'Please describe dietary needs.'),
  customRequest: z.string().optional(),
  age: z.coerce.number().positive(),
  healthConditions: z.string(),
});

export type MealPlanState = {
  message?: string | null;
  mealPlan?: GenerateAdaptiveMealPlanOutput | null;
  errors?: {
    availableResources?: string[];
    dietaryRestrictions?: string[];
    customRequest?: string[];
    age?: string[];
    healthConditions?: string[];
  } | null;
};

export async function generateMealPlanAction(
  prevState: MealPlanState,
  formData: FormData
): Promise<MealPlanState> {
  const validatedFields = mealPlanSchema.safeParse({
    availableResources: formData.get('availableResources'),
    dietaryRestrictions: formData.get('dietaryRestrictions'),
    customRequest: formData.get('customRequest'),
    age: formData.get('age'),
    healthConditions: formData.get('healthConditions'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the fields.',
      mealPlan: null,
    };
  }

  try {
    const result = await generateAdaptiveMealPlan(
      validatedFields.data as GenerateAdaptiveMealPlanInput
    );
    
    revalidatePath('/meal-planner');

    return {
      message: 'Successfully generated meal plan!',
      mealPlan: result,
      errors: null,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred while generating the meal plan.',
      mealPlan: null,
      errors: null,
    };
  }
}

export async function generateRecipeAction(input: GenerateRecipeInput): Promise<GenerateRecipeOutput | null> {
    try {
        const result = await generateRecipe(input);
        return result;
    } catch (error) {
        console.error('Error generating recipe:', error);
        return null;
    }
}


export async function handleNewsAlertCheck(headline: string, content: string) {
  try {
    const result = await shouldAlert({
      newsHeadline: headline,
      newsContent: content,
    });
    return result;
  } catch (error) {
    console.error('Error checking for alert:', error);
    return {
      shouldAlert: false,
      alertMessage: 'Could not determine alert status.',
    };
  }
}
