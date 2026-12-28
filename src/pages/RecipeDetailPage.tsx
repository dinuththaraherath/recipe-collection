import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as recipeService from '../services/recipeService';
import { useRecipeStore } from '../store/recipeStore';
import { useAuthStore } from '../store/authStore';
import ConfirmDialog from '../components/ConfirmDialog';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const cuisineEmoji: Record<string, string> = {
  Italian: '🍝', Indian: '🍛', Thai: '🍜', Mexican: '🌮',
  Japanese: '🍣', French: '🥖', Greek: '🥗', Chinese: '🥡', American: '🥞',
};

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
    <article className="detail-page">
      <div className="detail-hero">
        <div className="detail-emoji" aria-hidden="true">
          {cuisineEmoji[recipe.cuisine] ?? '🍽️'}
        </div>
        <h1>{recipe.title}</h1>
        <p className="detail-meta">
          {recipe.cuisine} · <span className={`badge badge-${recipe.difficulty.toLowerCase()}`}>{recipe.difficulty}</span> · {recipe.prepMinutes} min · serves {recipe.servings}
        </p>
      </div>

      <h2>Ingredients</h2>
      <ul className="ingredient-list">
        {recipe.ingredients.map((ing, i) => (
          <li key={i}><strong>{ing.quantity}</strong> {ing.name}</li>
        ))}
      </ul>

      <h2>Steps</h2>
      <ol className="step-list">
        {recipe.steps.map((step, i) => <li key={i}>{step}</li>)}
      </ol>

      {token && (
        <div className="detail-actions">
          <Link to={`/recipes/${recipe.id}/edit`} className="btn btn-primary">
            ✏️ Edit
          </Link>
          <button onClick={() => setShowConfirm(true)} className="btn btn-danger">
            🗑️ Delete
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