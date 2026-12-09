import { create } from 'zustand';
import type { Recipe } from '../types/recipe';

interface RecipeState {
  recipes: Recipe[];
  setRecipes: (recipes: Recipe[]) => void;
  addRecipe: (recipe: Recipe) => void;
  updateRecipe: (id: string, data: Partial<Recipe>) => void;
  removeRecipe: (id: string) => void;
}

export const useRecipeStore = create<RecipeState>((set) => ({
  recipes: [],
  setRecipes: (recipes) => set({ recipes }),
  addRecipe: (recipe) => set((s) => ({ recipes: [...s.recipes, recipe] })),
  updateRecipe: (id, data) =>
    set((s) => ({
      recipes: s.recipes.map((r) => (r.id === id ? { ...r, ...data } : r)),
    })),
  removeRecipe: (id) =>
    set((s) => ({ recipes: s.recipes.filter((r) => r.id !== id) })),
}));