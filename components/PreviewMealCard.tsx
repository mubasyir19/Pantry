import { epilogue } from "@/utils/fonts";
import { formatDate } from "@/utils/formatDate";
import { createSlug } from "@/utils/slug";
import Image from "next/image";
import Link from "next/link";

interface PreviewMealCardProps {
  imageUrl: string;
  category: string;
  name: string;
  postedDate: string;
  className: string;
}

export default function PreviewMealCard({
  imageUrl,
  category,
  name,
  postedDate,
  className,
}: PreviewMealCardProps) {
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
        <p className="text-secondary text-xs font-semibold uppercase md:text-sm">
          {category}
        </p>
        <h1 className="my-2 text-2xl font-bold text-black">{name}</h1>
        {/* <p className={`${newsreader.className} text-sm text-black italic`}>
          {description}
        </p> */}
        <div className="mt-5 flex items-center justify-between">
          <p className="text-sm text-black">{formatDate(postedDate)}</p>
          <Link
            href={`/detail/${createSlug(name)}`}
            className="text-primary font-medium underline"
          >
            <button
              className={`${epilogue.className} cursor-pointer rounded-lg px-3 py-1 text-center text-sm text-amber-800 underline underline-offset-4`}
            >
              Detail Recipe
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
