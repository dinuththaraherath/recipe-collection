import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as recipeService from '../services/recipeService';
import { useRecipeStore } from '../store/recipeStore';
import RecipeForm from '../components/RecipeForm';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import type { Recipe } from '../types/recipe';

export default function RecipeEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { recipes, updateRecipe } = useRecipeStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const existing = recipes.find((r) => r.id === id);

  useEffect(() => {
    if (!id) return;
    if (existing) { setLoading(false); return; }
    setLoading(true);
    recipeService
      .getRecipeById(id)
      .then(() => setLoading(false))
      .catch((e: Error) => { setError(e.message); setLoading(false); });
  }, [id, existing]);

  async function handleUpdate(data: Omit<Recipe, 'id' | 'createdAt'>) {
    if (!id) return;
    await recipeService.updateRecipe(id, data);
    updateRecipe(id, data);
    navigate(`/recipes/${id}`);
  }

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!existing) return <ErrorMessage message="Recipe not found" />;

  return (
    <section>
      <h1>Edit Recipe</h1>
      <RecipeForm initialData={existing} onSubmit={handleUpdate} submitLabel="Save Changes" />
    </section>
  );
}