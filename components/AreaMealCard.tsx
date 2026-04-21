import { epilogue } from "@/utils/fonts";
import { createSlug } from "@/utils/slug";
import Image from "next/image";
import Link from "next/link";

interface AreaMealCardProps {
  imageUrl: string;
  name: string;
  className: string;
}

export default function AreaMealCard({
  imageUrl,
  name,
  className,
}: AreaMealCardProps) {
  return (
    <div className={`bg-white p-4 ${className}`}>
      <Image
        src={imageUrl}
        width={500}
        height={500}
        alt=""
        className="h-60 w-full object-cover"
      />
      <div className="mt-4">
        <h1 className="my-2 text-2xl font-bold text-black">{name}</h1>
        <div className="mt-5 flex items-center justify-between">
          <Link
            href={`/detail/${createSlug(name)}`}
            className="text-primary font-medium underline"
          >
            <button
              className={`${epilogue.className} cursor-pointer rounded-lg px-3 py-1 text-center text-sm text-amber-800 underline underline-offset-4`}
            >
              Reveal Recipe
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
