import { useEffect, useState } from 'react';
import * as recipeService from '../services/recipeService';
import { useRecipeStore } from '../store/recipeStore';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';

export default function RecipeListPage() {
  const { recipes, setRecipes } = useRecipeStore();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    recipeService
      .getRecipes()
      .then((data) => { if (!cancelled) setRecipes(data); })
      .catch((e: Error) => { if (!cancelled) setError(e.message); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [setRecipes]);

  const filtered = recipes.filter((r) =>
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSpinner label="Loading recipes…" />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <section>
      <h1>All Recipes</h1>
      <div style={{ marginBottom: '1.5rem' }}>
        <label htmlFor="search" style={{ marginRight: '0.5rem' }}>Search by title:</label>
        <input id="search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} style={{ padding: '0.5rem', width: '100%', maxWidth: '300px' }} />
      </div>
      
      {filtered.length === 0 ? (
        <EmptyState message="No recipes match your search." />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1rem' }}>
          {filtered.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </section>
  );
}