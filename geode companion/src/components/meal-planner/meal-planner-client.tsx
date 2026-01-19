'use client';

import { useActionState, useState, useRef, useEffect, useTransition } from 'react';
import { generateMealPlanAction, generateRecipeAction, type MealPlanState } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Bot, RefreshCw, ChefHat, Loader } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { GenerateAdaptiveMealPlanOutput, GenerateRecipeOutput } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { mockUserProfile } from '@/lib/data';

const initialState: MealPlanState = {
  message: null,
  mealPlan: null,
  errors: null,
};

function SubmitButton() {
  const [isPending] = useTransition();
  return (
    <Button type="submit" className="w-full" size="lg" disabled={isPending}>
      {isPending ? <Loader className="mr-2 h-5 w-5 animate-spin" /> : <Bot className="mr-2 h-5 w-5" />}
      Generate Meal Plan
    </Button>
  );
}

function RecipeAccordion({ mealItem }: { mealItem: string }) {
  const [recipe, setRecipe] = useState<GenerateRecipeOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetRecipe = async () => {
    if (recipe) return; // Don't fetch again if we already have it
    setIsLoading(true);
    try {
      const result = await generateRecipeAction({ mealItem });
      if (result) {
        setRecipe(result);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not generate recipe.',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An unexpected error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value={mealItem}>
        <AccordionTrigger onClick={handleGetRecipe} className="text-sm font-medium hover:no-underline">
          <div className="flex items-center gap-2">
            {isLoading ? <Loader className="h-4 w-4 animate-spin" /> : <ChefHat className="h-4 w-4 text-primary" />}
            <span>{mealItem}</span>
          </div>
        </AccordionTrigger>
        <AccordionContent>
          {recipe ? (
            <div className="space-y-4 px-4 pb-2 text-base">
              <div>
                <h4 className="font-bold text-foreground">Ingredients</h4>
                <ul className="list-disc pl-5 mt-1 text-muted-foreground">
                  {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-foreground">Instructions</h4>
                <ol className="list-decimal pl-5 mt-1 space-y-1 text-muted-foreground">
                  {recipe.instructions.map((inst, i) => <li key={i}>{inst}</li>)}
                </ol>
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground px-4">Click to generate recipe.</p>
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export default function MealPlannerClient() {
  const [state, formAction] = useActionState(generateMealPlanAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  
  const userProfile = mockUserProfile;

  useEffect(() => {
    if (state.message && state.errors) {
      toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    } else if (state.message && state.mealPlan) {
        toast({
            title: 'Success',
            description: state.message,
        })
    }
  }, [state, toast]);
  
  const handleReset = () => {
    formRef.current?.reset();
    // This is a workaround to reset the form state managed by useActionState
    formAction(new FormData());
  };

  const mealPlan = state.mealPlan as GenerateAdaptiveMealPlanOutput | null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <form ref={formRef} action={formAction}>
          <CardHeader>
            <CardTitle>Your Meal Preferences</CardTitle>
            <CardDescription>Provide details for the AI to generate your plan. Your age and health conditions are automatically included.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <input type="hidden" name="age" value={userProfile.age} />
            <input type="hidden" name="healthConditions" value={userProfile.healthConditions} />
            <div className="space-y-2">
              <Label htmlFor="availableResources">Available Resources</Label>
              <Textarea id="availableResources" name="availableResources" placeholder="e.g., Algae paste, nutrient packs, hydroponic lettuce, insect protein bars..." rows={3} defaultValue="Algae paste, nutrient packs, hydroponic lettuce, insect protein bars, synthetic chicken protein, quinoa, black beans."/>
              {state.errors?.availableResources && <p className="text-sm text-destructive">{state.errors.availableResources[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="dietaryRestrictions">Dietary Restrictions & Preferences</Label>
              <Textarea id="dietaryRestrictions" name="dietaryRestrictions" placeholder="e.g., Vegetarian, no soy, high-protein preference." rows={3} defaultValue="Vegetarian, high-protein"/>
              {state.errors?.dietaryRestrictions && <p className="text-sm text-destructive">{state.errors.dietaryRestrictions[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="customRequest">Custom Request (Optional)</Label>
              <Textarea id="customRequest" name="customRequest" placeholder="e.g., 'Something spicy for dinner', 'Easy to prepare meals for the next 3 cycles'." rows={3} />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      <Card className="bg-card/50 flex flex-col">
        <CardHeader>
          <CardTitle>Generated Meal Plan</CardTitle>
          <CardDescription>Your AI-curated nutritional schedule.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          {mealPlan ? (
            <div className="space-y-4">
              {[
                { mealType: 'Breakfast', data: mealPlan.breakfast },
                { mealType: 'Lunch', data: mealPlan.lunch },
                { mealType: 'Dinner', data: mealPlan.dinner },
              ].map(({ mealType, data }) => (
                <div key={mealType}>
                  <h3 className="font-headline text-lg font-bold text-primary mb-2">{mealType}: {data.title}</h3>
                  <div className="space-y-1">
                    {data.items.map((item) => (
                      <RecipeAccordion key={item} mealItem={item} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-center p-8 border border-dashed rounded-md">
              <p className="text-muted-foreground">Your meal plan will appear here once generated.</p>
            </div>
          )}
        </CardContent>
        {state.mealPlan && (
            <CardFooter>
                <Button variant="outline" className="w-full" onClick={handleReset}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Start Over
                </Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
