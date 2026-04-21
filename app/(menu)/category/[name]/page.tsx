import PreviewMealCard from "@/components/PreviewMealCard";
import { filterMealByCategory } from "@/services/meal";
import { Meal } from "@/types/meal";
import { homeMadeApple } from "@/utils/fonts";
import { deSlug } from "@/utils/slug";
import React from "react";

interface Props {
  params: Promise<{
    name: string;
  }>;
}

export default async function DetailCategoryPage({ params }: Props) {
  const { name } = await params;
  const deSlugCategory = deSlug(name);
  const data = await filterMealByCategory(deSlugCategory);
  return (
    <div>
      <section className="container mx-auto px-6 py-8">
        <h1
          className={`${homeMadeApple.className} text-primary text-center text-3xl`}
        >
          Category - {deSlugCategory}
        </h1>
      </section>
      <section className="container mx-auto px-6 py-8">
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.meals.map((item: Meal, index: number) => (
            <PreviewMealCard
              key={item.idMeal}
              imageUrl={item.strMealThumb}
              category={item.strCategory}
              name={item.strMeal}
              postedDate={item.dateModified || ""}
              className={`${index % 2 === 0 ? "rotate-1" : "-rotate-1"}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
