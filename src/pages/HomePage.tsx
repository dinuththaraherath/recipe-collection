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

  const featured = recipes.slice(0, 3);

  return (
    <section>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h1>Welcome to Recipe Collection</h1>
        <p>Browse, add, and manage your favourite recipes.</p>
      </div>
      
      <h2>Featured Recipes</h2>
      {featured.length === 0 ? <p>Loading…</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {featured.map((r) => <RecipeCard key={r.id} recipe={r} />)}
        </div>
      )}
    </section>
  );
}