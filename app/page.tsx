import CategoryList from "@/components/CategoryList";
import HeadRecipe from "@/components/HeadRecipe";
import ListMeals from "@/components/ListMeals";
import MealByCountry from "@/components/MealByCountry";
import { epilogue } from "@/utils/fonts";

export default function Home() {
  return (
    <div className="pb-32">
      <section className="h-96 px-6 py-8">
        <div className="container mx-auto">
          <HeadRecipe />
        </div>
      </section>
      <section className="container mx-auto px-6 pt-36 pb-8">
        <CategoryList />
      </section>
      <section className="container mx-auto px-6 py-8">
        <MealByCountry />
      </section>
      <section className="container mx-auto px-6">
        <h1
          className={`text-2xl font-semibold text-black ${epilogue.className}`}
        >
          New to the Collection
        </h1>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          <ListMeals />
        </div>
      </section>
    </div>
  );
}
