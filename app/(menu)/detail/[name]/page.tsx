import InstructionList from "@/components/InstructionList";
import { getDetailMeal } from "@/services/meal";
import { getIngredients } from "@/utils/ingredient";
import { getInstructions } from "@/utils/instruction";
import { deSlug } from "@/utils/slug";
import Image from "next/image";

interface Props {
  params: Promise<{
    name: string;
  }>;
}

export default async function DetailMenuPage({ params }: Props) {
  const { name } = await params;
  const deSlugName = deSlug(name);
  const data = await getDetailMeal(deSlugName);
  const meal = data.meals[0];
  const ingredients = getIngredients(meal);
  const steps = getInstructions(meal.strInstructions);

  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mx-auto w-full lg:w-3/4">
        <Image
          src={meal.strMealThumb}
          width={2040}
          height={2040}
          alt=""
          className="mx-auto h-80 w-full rounded-xl object-cover"
        />
      </div>
      <div className="mx-auto w-full py-4 lg:w-3/4">
        <h1 className="my-2 text-3xl text-amber-900">{meal.strMeal}</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <p className="text-base text-black">Category : </p>
            <p className="bg-primary/10 rounded-md px-3 py-0.5 text-base font-medium text-amber-800">
              {meal.strCategory}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-base text-black">Region : </p>
            <p className="bg-secondary/10 text-secondary rounded-md px-3 py-0.5 text-base font-medium">
              {meal.strArea}
            </p>
          </div>
        </div>
      </div>
      <div className="mx-auto w-full py-4 lg:w-3/4">
        <div className="flex flex-col gap-6 md:flex-row">
          <div className="h-fit w-full rounded-lg bg-gray-300/30 p-5 md:w-fit">
            <h3 className="text-2xl font-medium text-amber-900">
              The Provisions
            </h3>
            <div className="mt-4 space-y-2">
              {ingredients.map((item, index) => (
                <div key={index} className="flex items-center gap-1.5">
                  <input type="checkbox" />
                  <label className="text-base text-black">
                    {item.ingredient} {item.measure && `- ${item.measure}`}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className="">
            <InstructionList steps={steps} />
          </div>
        </div>
      </div>
    </div>
  );
}
