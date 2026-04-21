import AreaMealCard from "@/components/AreaMealCard";
import { filterMealByArea } from "@/services/meal";
import { homeMadeApple } from "@/utils/fonts";
import { deSlug } from "@/utils/slug";

interface MealByArea {
  strMeal: string;
  strMealThumb: string;
  idMeal: string;
}

interface Props {
  params: Promise<{
    name: string;
  }>;
}

export default async function AreaMealPage({ params }: Props) {
  const { name } = await params;
  const deSlugCategory = deSlug(name);
  const data = await filterMealByArea(deSlugCategory);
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
          {data.meals.map((item: MealByArea, index: number) => (
            <AreaMealCard
              key={item.idMeal}
              imageUrl={item.strMealThumb}
              name={item.strMeal}
              className={`${index % 2 === 0 ? "rotate-1" : "-rotate-1"}`}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
