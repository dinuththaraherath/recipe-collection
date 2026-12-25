import { Link } from 'react-router-dom';
import type { Recipe } from '../types/recipe';

const cuisineEmoji: Record<string, string> = {
  Italian: '🍝', Indian: '🍛', Thai: '🍜', Mexican: '🌮',
  Japanese: '🍣', French: '🥖', Greek: '🥗', Chinese: '🥡', American: '🥞',
};

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="recipe-card">
      <div className="recipe-card-banner" aria-hidden="true">
        {cuisineEmoji[recipe.cuisine] ?? '🍽️'}
      </div>
      <h3><Link to={`/recipes/${recipe.id}`}>{recipe.title}</Link></h3>
      <p>{recipe.cuisine} · {recipe.difficulty} · {recipe.prepMinutes} min · serves {recipe.servings}</p>
    </article>
  );
}