import type { LucideIcon } from "lucide-react";
import type { z } from 'zod';
import type { GenerateAdaptiveMealPlanOutput as GenkitMealPlanOutput } from '@/ai/flows/generate-adaptive-meal-plan';
import type { GenerateRecipeOutput as GenkitRecipeOutput } from '@/ai/flows/generate-recipe';

export type StatusMetric = {
  label: string;
  value: string;
  unit: string;
  icon: LucideIcon;
  change?: string;
  changeType?: 'increase' | 'decrease';
};

export type NewsItem = {
  id: string;
  category: string;
  headline: string;
  content: string;
  author: string;
  timestamp: string;
  imageId: string;
};

export type SettlementInfo = {
  id: string;
  title: string;
  content: string;
  icon: LucideIcon;
};

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export type Robot = {
  id: string;
  name: string;
  location: string;
  battery: number;
  status: 'idle' | 'patrolling' | 'charging' | 'low battery';
  model: string;
};

export type UserProfile = {
  uid: string;
  username: string;
  email: string;
  displayName: string;
  dietaryPreferences: string;
  dietaryRestrictions: string;
  location: string;
  age: number;
  healthConditions: string;
  electricityUsage: number;
  resourceWastage: number;
};

export type GenerateAdaptiveMealPlanOutput = GenkitMealPlanOutput;
export type GenerateRecipeOutput = GenkitRecipeOutput;
