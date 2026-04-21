type IngredientKey = `strIngredient${number}`;
type MeasureKey = `strMeasure${number}`;

export type Meal = {
  idMeal: string;
  strMeal: string;
  strMealAlternate: string | null;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string;
  strYoutube: string;
  strSource: string | null;
  strImageSource: string | null;
  strCreativeCommonsConfirmed: string | null;
  dateModified: string | null;
} & {
  [key in IngredientKey]?: string | null;
} & {
  [key in MeasureKey]?: string | null;
};
