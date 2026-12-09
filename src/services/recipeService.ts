import type { Recipe } from '../types/recipe';

const BASE_URL = import.meta.env.BASE_URL + 'data/recipes.json';

function delay(ms = 400) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getRecipes(): Promise<Recipe[]> {
  await delay();
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error(`Failed to load recipes (status ${response.status})`);
  }
  return response.json();
}

export async function getRecipeById(id: string): Promise<Recipe> {
  const recipes = await getRecipes();
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) throw new Error(`Recipe with id ${id} not found`);
  return recipe;
}

export async function createRecipe(
  data: Omit<Recipe, 'id' | 'createdAt'>
): Promise<Recipe> {
  await delay();
  return {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
}

export async function updateRecipe(id: string, data: Partial<Recipe>): Promise<Recipe> {
  await delay();
  return { ...(data as Recipe), id };
}

export async function deleteRecipe(_id: string): Promise<void> {
  await delay();
}