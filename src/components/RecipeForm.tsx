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

  const updateIngredient = (i: number, f: keyof Ingredient, v: string) =>
    setIngredients((p) => p.map((ing, idx) => (idx === i ? { ...ing, [f]: v } : ing)));
  const addIngredient = () => setIngredients((p) => [...p, { name: '', quantity: '' }]);
  const removeIngredient = (i: number) => setIngredients((p) => p.filter((_, idx) => idx !== i));
  const updateStep = (i: number, v: string) => setSteps((p) => p.map((s, idx) => (idx === i ? v : s)));
  const addStep = () => setSteps((p) => [...p, '']);
  const removeStep = (i: number) => setSteps((p) => p.filter((_, idx) => idx !== i));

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
    <form onSubmit={handleSubmit} noValidate className="form-page">
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-invalid={!!errors.title}
        />
        {errors.title && <p role="alert" className="field-error">{errors.title}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="cuisine">Cuisine</label>
        <select
          id="cuisine"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          aria-invalid={!!errors.cuisine}
        >
          <option value="">-- Select cuisine --</option>
          {CUISINES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        {errors.cuisine && <p role="alert" className="field-error">{errors.cuisine}</p>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="difficulty">Difficulty</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty)}
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="prepMinutes">Prep Time (minutes)</label>
          <input
            id="prepMinutes"
            type="number"
            value={prepMinutes}
            onChange={(e) => setPrepMinutes(e.target.value)}
            aria-invalid={!!errors.prepMinutes}
          />
          {errors.prepMinutes && <p role="alert" className="field-error">{errors.prepMinutes}</p>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="servings">Servings</label>
        <input
          id="servings"
          type="number"
          value={servings}
          onChange={(e) => setServings(e.target.value)}
          aria-invalid={!!errors.servings}
        />
        {errors.servings && <p role="alert" className="field-error">{errors.servings}</p>}
      </div>

      <fieldset>
        <legend>Ingredients</legend>
        {ingredients.map((ing, i) => (
          <div key={i} className="dynamic-row">
            <input
              type="text"
              placeholder="Quantity (e.g. 200g)"
              value={ing.quantity}
              onChange={(e) => updateIngredient(i, 'quantity', e.target.value)}
              style={{ flex: 1 }}
              aria-label={`Ingredient ${i + 1} quantity`}
            />
            <input
              type="text"
              placeholder="Name (e.g. Flour)"
              value={ing.name}
              onChange={(e) => updateIngredient(i, 'name', e.target.value)}
              style={{ flex: 2 }}
              aria-label={`Ingredient ${i + 1} name`}
            />
            <button
              type="button"
              onClick={() => removeIngredient(i)}
              disabled={ingredients.length === 1}
              className="remove-btn"
            >
              ✕
            </button>
          </div>
        ))}
        {errors.ingredients && <p role="alert" className="field-error">{errors.ingredients}</p>}
        <button type="button" onClick={addIngredient} className="add-row-btn">
          + Add Ingredient
        </button>
      </fieldset>

      <fieldset>
        <legend>Steps</legend>
        {steps.map((step, i) => (
          <div key={i} className="dynamic-row">
            <span style={{ padding: '0.5rem 0.25rem', fontWeight: 600, color: '#64748b' }}>
              {i + 1}.
            </span>
            <textarea
              value={step}
              onChange={(e) => updateStep(i, e.target.value)}
              rows={2}
              style={{ flex: 1 }}
              aria-label={`Step ${i + 1}`}
            />
            <button
              type="button"
              onClick={() => removeStep(i)}
              disabled={steps.length === 1}
              className="remove-btn"
            >
              ✕
            </button>
          </div>
        ))}
        {errors.steps && <p role="alert" className="field-error">{errors.steps}</p>}
        <button type="button" onClick={addStep} className="add-row-btn">
          + Add Step
        </button>
      </fieldset>

      <button
        type="submit"
        disabled={hasErrors}
        className="btn btn-primary"
        style={{ width: '100%', padding: '0.8rem', fontSize: '1rem', marginTop: '0.5rem' }}
      >
        {submitLabel}
      </button>
    </form>
  );
}