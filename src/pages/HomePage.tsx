import { useEffect } from 'react';
import * as recipeService from '../services/recipeService';
import { useRecipeStore } from '../store/recipeStore';
import RecipeCard from '../components/RecipeCard';

export default function HomePage() {
  const { recipes, setRecipes } = useRecipeStore();

  useEffect(() => {
    if (recipes.length === 0) {
      recipeService.getRecipes().then(setRecipes).catch(() => {});
    }
  }, [recipes.length, setRecipes]);

  const featured = (recipes || []).filter(Boolean).slice(0, 3);

  return (
    <section>
      <div className="hero">
        <h1>🍽️ Recipe Collection</h1>
        <p>Browse, add, and manage your favourite recipes from around the world.</p>
      </div>

      <h2>Featured Recipes</h2>
      {featured.length === 0 ? (
        <p>Loading…</p>
      ) : (
        <div className="recipe-grid">
          {featured.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </section>
  );
}