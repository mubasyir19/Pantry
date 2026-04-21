import { country } from "@/utils/country";
import { epilogue } from "@/utils/fonts";
import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function MealByCountry() {
  return (
    <div>
      <h1 className={`text-2xl font-semibold text-black ${epilogue.className}`}>
        Browse By Country
      </h1>
      <div className="flex flex-wrap items-stretch justify-center gap-3">
        {country.map((item, index) => (
          <Link key={index} href={`/area/${item.link}`}>
            <Image
              src={`${process.env.NEXT_PUBLIC_IMAGE}/${item.imageUrl}`}
              width={100}
              height={100}
              alt="meal"
              className="size-16"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
