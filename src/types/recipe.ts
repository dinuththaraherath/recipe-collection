export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Ingredient {
  name: string;
  quantity: string;
}

export interface Recipe {
  id: string;
  title: string;
  cuisine: string;
  difficulty: Difficulty;
  prepMinutes: number;
  servings: number;
  ingredients: Ingredient[];
  steps: string[];
  createdAt: string;
}