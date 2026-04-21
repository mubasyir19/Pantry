import { epilogue, homeMadeApple } from "@/utils/fonts";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="px-6 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <h1 className={`text-primary text-2xl ${homeMadeApple.className}`}>
            Pantry
          </h1>
          <p className={`${epilogue.className} text-sm`}>
            Design web by:{" "}
            <Link
              href={`https://github.com/mubasyir19`}
              target="_blank"
              className="text-secondary under\ font-semibold"
            >
              mubasyir19
            </Link>
          </p>
        </div>
        <div className="">
          <p className={`${epilogue.className} text-sm`}>
            API from:{" "}
            <Link
              href={`https://www.themealdb.com`}
              target="_blank"
              className="text-secondary under\ font-semibold underline underline-offset-4"
            >
              TheMealDB
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
