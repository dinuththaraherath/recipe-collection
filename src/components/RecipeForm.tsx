import { useState, type FormEvent } from 'react';
import type { Recipe, Difficulty, Ingredient } from '../types/recipe';
import { validateRecipe, type RecipeErrors } from '../utils/validation';

interface Props {
  initialData?: Partial<Recipe>;
  onSubmit: (data: Omit<Recipe, 'id' | 'createdAt'>) => void;
  submitLabel?: string;
}

const CUISINES = ['Italian', 'Indian', 'Thai', 'Mexican', 'Japanese', 'French', 'Greek', 'Chinese', 'American'];
const DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard'];

export default function RecipeForm({ initialData, onSubmit, submitLabel = 'Save' }: Props) {
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [cuisine, setCuisine] = useState(initialData?.cuisine ?? '');
  const [difficulty, setDifficulty] = useState<Difficulty>(initialData?.difficulty ?? 'Easy');
  const [prepMinutes, setPrepMinutes] = useState<string>(String(initialData?.prepMinutes ?? ''));
  const [servings, setServings] = useState<string>(String(initialData?.servings ?? ''));
  const [ingredients, setIngredients] = useState<Ingredient[]>(
    initialData?.ingredients?.length ? initialData.ingredients : [{ name: '', quantity: '' }]
  );
  const [steps, setSteps] = useState<string[]>(
    initialData?.steps?.length ? initialData.steps : ['']
  );
  const [errors, setErrors] = useState<RecipeErrors>({});

  function updateIngredient(index: number, field: keyof Ingredient, value: string) {
    setIngredients((prev) => prev.map((ing, i) => (i === index ? { ...ing, [field]: value } : ing)));
  }

  function addIngredient() {
    setIngredients((prev) => [...prev, { name: '', quantity: '' }]);
  }

  function removeIngredient(index: number) {
    setIngredients((prev) => prev.filter((_, i) => i !== index));
  }

  function updateStep(index: number, value: string) {
    setSteps((prev) => prev.map((s, i) => (i === index ? value : s)));
  }

  function addStep() {
    setSteps((prev) => [...prev, '']);
  }

  function removeStep(index: number) {
    setSteps((prev) => prev.filter((_, i) => i !== index));
  }

  const formData: Omit<Recipe, 'id' | 'createdAt'> = {
    title,
    cuisine,
    difficulty,
    prepMinutes: Number(prepMinutes),
    servings: Number(servings),
    ingredients,
    steps,
  };

  const currentErrors = validateRecipe(formData);
  const hasErrors = Object.keys(currentErrors).length > 0;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validateRecipe(formData);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    onSubmit(formData);
  }

  return (
    <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '600px' }}>
      {/* Title */}
      <div>
        <label htmlFor="title" style={{ display: 'block', fontWeight: 'bold' }}>Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={!!errors.title}
          style={{ width: '100%', padding: '0.5rem', borderColor: errors.title ? 'crimson' : '#ccc' }}
        />
        {errors.title && <p role="alert" style={{ color: 'crimson', margin: '0.25rem 0 0', fontSize: '0.85em' }}>{errors.title}</p>}
      </div>

      {/* Cuisine */}
      <div>
        <label htmlFor="cuisine" style={{ display: 'block', fontWeight: 'bold' }}>Cuisine</label>
        <select
          id="cuisine"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          aria-invalid={!!errors.cuisine}
          style={{ width: '100%', padding: '0.5rem', borderColor: errors.cuisine ? 'crimson' : '#ccc' }}
        >
          <option value="">-- Select cuisine --</option>
          {CUISINES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.cuisine && <p role="alert" style={{ color: 'crimson', margin: '0.25rem 0 0', fontSize: '0.85em' }}>{errors.cuisine}</p>}
      </div>

      {/* Difficulty */}
      <div>
        <label htmlFor="difficulty" style={{ display: 'block', fontWeight: 'bold' }}>Difficulty</label>
        <select
          id="difficulty"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          style={{ width: '100%', padding: '0.5rem' }}
        >
          {DIFFICULTIES.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>

      {/* Prep Minutes & Servings */}
      <div style={{ display: 'flex', gap: '1rem' }}>
        <div style={{ flex: 1 }}>
          <label htmlFor="prepMinutes" style={{ display: 'block', fontWeight: 'bold' }}>Prep Time (minutes)</label>
          <input
            id="prepMinutes"
            type="number"
            value={prepMinutes}
            onChange={(e) => setPrepMinutes(e.target.value)}
            aria-invalid={!!errors.prepMinutes}
            style={{ width: '100%', padding: '0.5rem', borderColor: errors.prepMinutes ? 'crimson' : '#ccc' }}
          />
          {errors.prepMinutes && <p role="alert" style={{ color: 'crimson', margin: '0.25rem 0 0', fontSize: '0.85em' }}>{errors.prepMinutes}</p>}
        </div>

        <div style={{ flex: 1 }}>
          <label htmlFor="servings" style={{ display: 'block', fontWeight: 'bold' }}>Servings</label>
          <input
            id="servings"
            type="number"
            value={servings}
            onChange={(e) => setServings(e.target.value)}
            aria-invalid={!!errors.servings}
            style={{ width: '100%', padding: '0.5rem', borderColor: errors.servings ? 'crimson' : '#ccc' }}
          />
          {errors.servings && <p role="alert" style={{ color: 'crimson', margin: '0.25rem 0 0', fontSize: '0.85em' }}>{errors.servings}</p>}
        </div>
      </div>

      {/* Ingredients */}
      <fieldset style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '4px' }}>
        <legend style={{ fontWeight: 'bold' }}>Ingredients</legend>
        {ingredients.map((ing, i) => (
          <div key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <input
              type="text"
              placeholder="Quantity (e.g. 200g)"
              value={ing.quantity}
              onChange={(e) => updateIngredient(i, 'quantity', e.target.value)}
              style={{ flex: 1, padding: '0.4rem' }}
              aria-label={`Ingredient ${i + 1} quantity`}
            />
            <input
              type="text"
              placeholder="Name (e.g. Flour)"
              value={ing.name}
              onChange={(e) => updateIngredient(i, 'name', e.target.value)}
              style={{ flex: 2, padding: '0.4rem' }}
              aria-label={`Ingredient ${i + 1} name`}
            />
            <button type="button" onClick={() => removeIngredient(i)} disabled={ingredients.length === 1} style={{ padding: '0 0.5rem' }}>✕</button>
          </div>
        ))}
        {errors.ingredients && <p role="alert" style={{ color: 'crimson', margin: '0.25rem 0', fontSize: '0.85em' }}>{errors.ingredients}</p>}
        <button type="button" onClick={addIngredient} style={{ padding: '0.4rem 0.8rem' }}>+ Add Ingredient</button>
      </fieldset>

      {/* Steps */}
      <fieldset style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '4px' }}>
        <legend style={{ fontWeight: 'bold' }}>Steps</legend>
        {steps.map((step, i) => (
          <div key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ padding: '0.4rem' }}>{i + 1}.</span>
            <textarea
              value={step}
              onChange={(e) => updateStep(i, e.target.value)}
              rows={2}
              style={{ flex: 1, padding: '0.4rem' }}
              aria-label={`Step ${i + 1}`}
            />
            <button type="button" onClick={() => removeStep(i)} disabled={steps.length === 1} style={{ padding: '0 0.5rem' }}>✕</button>
          </div>
        ))}
        {errors.steps && <p role="alert" style={{ color: 'crimson', margin: '0.25rem 0', fontSize: '0.85em' }}>{errors.steps}</p>}
        <button type="button" onClick={addStep} style={{ padding: '0.4rem 0.8rem' }}>+ Add Step</button>
      </fieldset>

      <button
        type="submit"
        disabled={hasErrors}
        style={{
          padding: '0.75rem',
          background: hasErrors ? '#ccc' : '#2e7d32',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: hasErrors ? 'not-allowed' : 'pointer',
          fontWeight: 'bold'
        }}
      >
        {submitLabel}
      </button>
    </form>
  );
}