import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as recipeService from '../services/recipeService';
import { useRecipeStore } from '../store/recipeStore';
import { useAuthStore } from '../store/authStore';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { recipes, removeRecipe } = useRecipeStore();
  const token = useAuthStore((s) => s.token);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const recipe = recipes.find((r) => r.id === id);

  useEffect(() => {
    if (!id) return;
    if (recipe) { setLoading(false); return; }
    setLoading(true);
    recipeService
      .getRecipeById(id)
      .then(() => setLoading(false))
      .catch((e: Error) => { setError(e.message); setLoading(false); });
  }, [id, recipe]);

  async function handleDelete() {
    if (!id) return;
    try {
      await recipeService.deleteRecipe(id);
      removeRecipe(id);
      navigate('/recipes');
    } catch (e) {
      setError((e as Error).message);
    }
  }

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;
  if (!recipe) return <ErrorMessage message="Recipe not found" />;

  return (
    <article style={{ maxWidth: '700px', margin: '0 auto' }}>
      <h1>{recipe.title}</h1>
      <p style={{ color: '#666' }}>
        {recipe.cuisine} · {recipe.difficulty} · {recipe.prepMinutes} min · serves {recipe.servings}
      </p>

      <h2>Ingredients</h2>
      <ul>
        {recipe.ingredients.map((ing, i) => (
          <li key={i}>{ing.quantity} {ing.name}</li>
        ))}
      </ul>

      <h2>Steps</h2>
      <ol>
        {recipe.steps.map((step, i) => <li key={i}>{step}</li>)}
      </ol>

      {token && (
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
          <Link to={`/recipes/${recipe.id}/edit`} style={{ padding: '0.5rem 1rem', border: '1px solid #333', borderRadius: '4px', textDecoration: 'none', color: 'inherit' }}>
            Edit
          </Link>
          <button onClick={() => setShowConfirm(true)} style={{ padding: '0.5rem 1rem', background: 'crimson', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Delete
          </button>
        </div>
      )}

      <ConfirmDialog
        isOpen={showConfirm}
        title="Delete this recipe?"
        message={`"${recipe.title}" will be permanently removed.`}
        onConfirm={handleDelete}
        onCancel={() => setShowConfirm(false)}
      />
    </article>
  );
}