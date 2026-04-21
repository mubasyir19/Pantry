import SearchMeal from "@/components/SearchMeal";
import { homeMadeApple } from "@/utils/fonts";

export default function DiscoverPage() {
  return (
    <div>
      <section className="container mx-auto px-6 py-8">
        <h1 className={`${homeMadeApple.className} text-primary text-3xl`}>
          Search
        </h1>
        <SearchMeal />
      </section>
      {/* <section className="container mx-auto px-6 py-8">
        <h1 className="text-2xl font-medium text-black">Seasonal Spotlight</h1>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2"></div>
      </section> */}
    </div>
  );
}
