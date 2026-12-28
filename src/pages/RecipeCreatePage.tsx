import { useNavigate } from 'react-router-dom';
import * as recipeService from '../services/recipeService';
import { useRecipeStore } from '../store/recipeStore';
import RecipeForm from '../components/RecipeForm';
import type { Recipe } from '../types/recipe';

export default function RecipeCreatePage() {
  const navigate = useNavigate();
  const addRecipe = useRecipeStore((s) => s.addRecipe);

  async function handleCreate(data: Omit<Recipe, 'id' | 'createdAt'>) {
    const newRecipe = await recipeService.createRecipe(data);
    addRecipe(newRecipe);
    navigate(`/recipes/${newRecipe.id}`);
  }

  return (
    <section>
      <h1>➕ Add a New Recipe</h1>
      <RecipeForm onSubmit={handleCreate} submitLabel="Create Recipe" />
    </section>
  );
}