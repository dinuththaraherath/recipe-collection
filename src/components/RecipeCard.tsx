import { Link } from 'react-router-dom';
import type { Recipe } from '../types/recipe';

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
      <h3 style={{ marginTop: 0 }}><Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link></h3>
      <p style={{ margin: 0, color: '#666' }}>
        {recipe.cuisine} · {recipe.difficulty} · {recipe.prepMinutes} min · serves {recipe.servings}
      </p>
    </article>
  );
}