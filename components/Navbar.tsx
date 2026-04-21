"use client";

import { homeMadeApple, newsreader } from "@/utils/fonts";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="sticky w-full px-6 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-5">
          <h1 className={`text-primary text-2xl ${homeMadeApple.className}`}>
            Pantry
          </h1>
          <div className="flex items-center gap-3">
            <div className="">
              <Link
                href={`/`}
                className={`text-sm font-semibold md:text-base ${newsreader.className} ${pathname === "/" ? "text-amber-800 underline underline-offset-4" : "text-gray-400"}`}
              >
                Home
              </Link>
            </div>
            <div className="">
              <Link
                href={`/discover`}
                className={`text-sm font-semibold md:text-base ${newsreader.className} ${pathname === "/discover" ? "text-amber-800 underline underline-offset-4" : "text-gray-400"}`}
              >
                Discover
              </Link>
            </div>
            <div className="">
              <Link
                href={`/book`}
                className={`text-sm font-semibold md:text-base ${newsreader.className} ${pathname === "/book" ? "text-amber-800 underline underline-offset-4" : "text-gray-400"}`}
              >
                My Book
              </Link>
            </div>
          </div>
        </div>
        <div className=""></div>
      </div>
    </nav>
  );
}
