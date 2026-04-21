import { Meal } from "@/types/meal";

export function getIngredients(meal: Meal) {
  const results = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();

    if (!ingredient) continue;

    results.push({
      ingredient,
      measure: measure || "",
    });
  }

  return results;
}
