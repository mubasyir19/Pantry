"use client";

import { searchMealByName } from "@/services/meal";
import { Meal } from "@/types/meal";
import { epilogue, homeMadeApple } from "@/utils/fonts";
import { createSlug } from "@/utils/slug";
import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";

export default function SearchMeal() {
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch] = useDebounce(search, 400);
  const [results, setResults] = useState<Meal[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  //   const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      if (!debouncedSearch || debouncedSearch.length < 2) {
        return;
      }

      setLoading(true);

      const data = await searchMealByName(debouncedSearch);
      setResults(data);

      setLoading(false);
    };

    fetchData();
  }, [debouncedSearch]);

  return (
    <div className="mt-10 rounded-xl bg-[#F8F3EB]/60 px-6 py-8 shadow-lg">
      <p className="text-secondary text-base">Search by name</p>
      <div className="flex items-stretch gap-3 border-b border-gray-300/70 py-6">
        <input
          type="text"
          name="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Pizza, Lasagna, etc."
          className="flex-1 px-4 text-xl outline-none placeholder:text-xl placeholder:text-gray-400/70"
        />
        <button>
          <Search className="text-primary size-7" />
        </button>
      </div>
      {loading && (
        <div
          className={`text-black ${epilogue.className} py-3 text-center text-base font-medium`}
        >
          Loading...
        </div>
      )}
      {results.length > 0 ? (
        <div className="mt-10">
          {results.map((item) => (
            <div key={item.idMeal}>
              <div className="flex items-center justify-between py-3">
                <div className="">
                  <p className="text-xl text-black">{item.strMeal}</p>
                  <p
                    className={`text-secondary text-sm ${homeMadeApple.className}`}
                  >
                    {item.strCategory}
                  </p>
                </div>
                <Link href={`/detail/${createSlug(item.strMeal)}`}>
                  <p className="text-primary text-sm font-semibold underline underline-offset-4">
                    Reveal Recipe
                  </p>
                </Link>
              </div>
              <hr className="via-primary h-px w-full border-0 bg-linear-to-r from-transparent to-transparent" />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10">
          <p className={`${homeMadeApple.className} text-secondary text-base`}>
            Some notes on what&apos;s fresh...
          </p>
          <div className="flex items-center justify-between py-3">
            <div className="">
              <p className="text-xl text-black">Sweet and Sour Chicken</p>
              <p
                className={`text-secondary text-sm ${homeMadeApple.className}`}
              >
                Try with wild oregano and sea salt
              </p>
            </div>
            <Link href={`/detail/${createSlug("Sweet and Sour Chicken")}`}>
              <p className="text-primary text-sm font-semibold underline underline-offset-4">
                Reveal Recipe
              </p>
            </Link>
          </div>
          <hr className="via-primary h-px w-full border-0 bg-linear-to-r from-transparent to-transparent" />
          <div className="flex items-center justify-between py-3">
            <div className="">
              <p className="text-xl text-black">
                Ramen Noodles with Boiled Egg
              </p>
              <p
                className={`text-secondary text-sm ${homeMadeApple.className}`}
              >
                Pairs lovely with coconut milki
              </p>
            </div>
            <Link
              href={`/detail/${createSlug("Ramen Noodles with Boiled Egg")}`}
            >
              <p className="text-primary text-sm font-semibold underline underline-offset-4">
                Reveal Recipe
              </p>
            </Link>
          </div>
        </div>
      )}
      {/* <div className="mt-10">
        <p className={`${homeMadeApple.className} text-secondary text-base`}>
          Some notes on what&apos;s fresh...
        </p>
        <div className="py-3">
          <p className="text-xl text-black">Heirloom Tomatoes</p>
          <p className={`text-secondary text-sm ${homeMadeApple.className}`}>
            Try with wild oregano and sea salt
          </p>
        </div>
        <hr className="via-primary h-px w-full border-0 bg-linear-to-r from-transparent to-transparent" />
        <div className="py-3">
          <p className="text-xl text-black">Sweet Thai Basil</p>
          <p className={`text-secondary text-sm ${homeMadeApple.className}`}>
            Pairs lovely with coconut milki
          </p>
        </div>
        <hr className="via-primary h-px w-full border-0 bg-linear-to-r from-transparent to-transparent" />
        <div className="py-3">
          <p className="text-xl text-black">Roasted Garlic</p>
          <p className={`text-secondary text-sm ${homeMadeApple.className}`}>
            For a slow-simmered Sunday gravy
          </p>
        </div>
        <hr className="via-primary h-px w-full border-0 bg-linear-to-r from-transparent to-transparent" />
      </div> */}
    </div>
  );
}
