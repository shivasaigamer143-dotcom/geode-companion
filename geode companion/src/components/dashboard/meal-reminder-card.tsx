'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Utensils } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const mealPlan = {
  breakfast: [
    {
      ageGroup: '4-8y',
      items: ['Rehydrated oatmeal with berries', 'Almond milk fortified with Vitamin D & Calcium', 'Chia seed snack'],
      nutrition: {
        calories: '350 kcal',
        proteins: '10g',
        calcium: '600mg',
        fiber: '6g',
      },
    },
    {
      ageGroup: '14-18y',
      items: ['Rehydrated oatmeal with berries', 'Almond milk fortified with Vitamin D & Calcium'],
      nutrition: {
        calories: '550 kcal',
        proteins: '20g',
        calcium: '800mg',
        fiber: '8g',
      },
    },
    {
      ageGroup: '19-50y',
      items: ['Rehydrated oatmeal with berries', 'Almond milk fortified with Vitamin D & Calcium'],
      nutrition: {
        calories: '500 kcal',
        proteins: '18g',
        calcium: '1g',
        fiber: '8g',
      },
    },
  ],
};

export default function MealReminderCard() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Utensils className="text-primary" />
          <span>Daily Meal Plan</span>
        </CardTitle>
        <CardDescription>Your breakfast schedule, tailored for you.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <Tabs defaultValue="19-50y">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="4-8y">4-8y</TabsTrigger>
            <TabsTrigger value="14-18y">14-18y</TabsTrigger>
            <TabsTrigger value="19-50y">19-50y</TabsTrigger>
          </TabsList>
          {mealPlan.breakfast.map((plan) => (
            <TabsContent key={plan.ageGroup} value={plan.ageGroup}>
              <div className="mt-4 rounded-lg border bg-card p-4">
                <h4 className="font-headline text-lg font-bold text-primary mb-3">Breakfast</h4>
                <ul className="list-disc space-y-2 pl-5 text-sm text-foreground">
                  {plan.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                  {Object.entries(plan.nutrition).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="capitalize text-muted-foreground">{key}</span>
                      <span className="font-medium text-foreground">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full bg-primary/20 text-primary border border-primary hover:bg-primary/30">
          <Link href="/meal-planner">
            View Full Meal Plan
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
