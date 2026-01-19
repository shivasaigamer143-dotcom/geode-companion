import MealPlannerClient from '@/components/meal-planner/meal-planner-client';

export default function MealPlannerPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-headline font-bold text-primary">AI Meal Planner</h1>
        <p className="text-muted-foreground mt-2">
          Generate adaptive meal plans based on available resources, dietary restrictions, and settlement context.
        </p>
      </div>
      <MealPlannerClient />
    </div>
  );
}
