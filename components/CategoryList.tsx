import { getAllCategories } from "@/services/category";
import { Category } from "@/types/category";
import { epilogue, homeMadeApple } from "@/utils/fonts";
import Image from "next/image";
import Link from "next/link";

export default async function CategoryList() {
  const dataCategories = await getAllCategories();

  return (
    <div className="">
      <h1 className={`text-2xl font-semibold text-black ${epilogue.className}`}>
        Browse the Cupboards
      </h1>
      <div className="mt-5 grid grid-cols-3 gap-3 md:grid-cols-5 lg:grid-cols-7 lg:gap-5 xl:grid-cols-8">
        {dataCategories.categories.map((item: Category) => (
          <Link href={`/category/${item.strCategory}`} key={item.idCategory}>
            <div className="space-y-3">
              <Image
                src={item.strCategoryThumb}
                width={500}
                height={500}
                alt=""
                className="border-primary mx-auto size-24 rounded-full border-2 object-cover p-1"
              />
              <p
                className={`${homeMadeApple.className} text-center text-base text-black`}
              >
                {item.strCategory}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
