import { getListMeal } from "@/services/meal";
import { Meal } from "@/types/meal";
import React from "react";
import PreviewMealCard from "./PreviewMealCard";

export default async function ListMeals() {
  const list = await getListMeal();
  return (
    <>
      {list.meals.slice(0, 9).map((item: Meal, index: number) => (
        <PreviewMealCard
          key={item.idMeal}
          imageUrl={item.strMealThumb}
          category={item.strCategory}
          name={item.strMeal}
          postedDate={item.dateModified || ""}
          className={`${index % 2 === 0 ? "rotate-1" : "-rotate-1"}`}
        />
      ))}
    </>
  );
}
