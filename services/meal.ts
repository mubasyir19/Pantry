// export const getHeadMeal = async () => {
//   const res = fetch(`${process.env.NEXT_PUBLIC_API_MEAL}/lookup.php?i=52772`);
//   const data = (await res).json();
//   return data;
// };

import { Meal } from "@/types/meal";

export const getRandomMeal = async () => {
  const res = fetch(`${process.env.NEXT_PUBLIC_API_MEAL}/random.php`);
  const data = (await res).json();
  return data;
};

export const getListMeal = async () => {
  const res = fetch(`${process.env.NEXT_PUBLIC_API_MEAL}/search.php?s=`);
  const data = (await res).json();
  return data;
};

export const getDetailMeal = async (name: string) => {
  const res = fetch(`${process.env.NEXT_PUBLIC_API_MEAL}/search.php?s=${name}`);
  const data = (await res).json();
  return data;
};

export const filterMealByCategory = async (category: string) => {
  const res = fetch(
    `${process.env.NEXT_PUBLIC_API_MEAL}/filter.php?c=${category}`,
  );
  const data = (await res).json();
  return data;
};

export const filterMealByArea = async (area: string) => {
  const res = fetch(`${process.env.NEXT_PUBLIC_API_MEAL}/filter.php?a=${area}`);
  const data = (await res).json();
  return data;
};

export const searchMealByIngredient = async (ingredient: string) => {
  const res = fetch(
    `${process.env.NEXT_PUBLIC_API_MEAL}/filter.php?i=${ingredient}`,
  );
  const data = (await res).json();
  return data;
};

export const searchMealByName = async (name: string): Promise<Meal[]> => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_MEAL}/search.php?s=${name}`,
    );

    if (!res.ok) {
      throw new Error("Failed to fetch meals");
    }

    const data = await res.json();

    return data.meals || []; // handle null
  } catch (error) {
    console.error("Search error:", error);
    return [];
  }
};
