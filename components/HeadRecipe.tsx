import { getRandomMeal } from "@/services/meal";
import { Meal } from "@/types/meal";
import { epilogue } from "@/utils/fonts";
import { createSlug } from "@/utils/slug";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default async function HeadRecipe() {
  const meal = await getRandomMeal();
  return (
    <>
      {meal.meals.map((item: Meal) => (
        <div
          key={item.idMeal}
          className="mx-auto grid w-full -rotate-1 grid-cols-1 gap-3 rounded-lg bg-white p-5 shadow-xl md:w-3/4 lg:grid-cols-2 xl:w-1/2"
        >
          <div className="">
            <Image
              src={item.strMealThumb}
              width={500}
              height={500}
              alt=""
              className="border-primary mx-auto h-40 w-full rounded-xl object-cover lg:h-full lg:w-full"
            />
          </div>
          <div className="">
            <p className="text-secondary text-xs uppercase">
              {item.strCategory}
            </p>
            <h1
              className={`my-3 text-2xl font-extrabold text-black md:text-3xl lg:text-4xl xl:text-5xl ${epilogue.className}`}
            >
              {item.strMeal}
            </h1>
            <p className="text-sm text-black italic md:text-base">
              &quot;The secret in the slow-braised carrots and the touch of
              rosemary from the garden corner.&quot;
            </p>
            <div className="mt-6 flex items-center gap-4">
              <div className="space-y-0.5">
                <p className="text-primary text-sm font-semibold">Prep Time</p>
                <p className="text-sm font-medium text-black">45 mins</p>
              </div>
              <p className="text-secondary">|</p>
              <div className="space-y-0.5">
                <p className="text-primary text-sm font-semibold">Servings</p>
                <p className="text-sm font-medium text-black">4-6 People</p>
              </div>
            </div>
            <div className="mt-3">
              <Link href={`/detail/${createSlug(item.strMeal)}`}>
                <button className="rounded-lg bg-amber-800 px-4 py-2 text-center text-sm font-semibold text-white md:text-base">
                  Reveal Recipe
                </button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
