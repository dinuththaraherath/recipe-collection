import type { Recipe } from '../types/recipe';

export type RecipeErrors = Partial<Record<keyof Omit<Recipe, 'id' | 'createdAt'>, string>>;

export function validateRecipe(
  r: Omit<Recipe, 'id' | 'createdAt'>
): RecipeErrors {
  const e: RecipeErrors = {};
  if (!r.title || r.title.trim().length < 2) e.title = 'Title is required (min 2 characters)';
  if (!r.cuisine) e.cuisine = 'Please select a cuisine';
  if (!Number.isInteger(r.prepMinutes) || r.prepMinutes <= 0 || r.prepMinutes > 1440)
    e.prepMinutes = 'Prep time must be 1–1440 minutes';
  if (!Number.isInteger(r.servings) || r.servings < 1 || r.servings > 50)
    e.servings = 'Servings must be 1–50';
  if (!r.ingredients?.some((i) => i.name.trim())) e.ingredients = 'Add at least one ingredient';
  if (!r.steps?.some((s) => s.trim())) e.steps = 'Add at least one step';
  return e;
}