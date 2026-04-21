import { homeMadeApple } from "@/utils/fonts";
import React from "react";

export default function BookPage() {
  return (
    <div className="h-screen">
      <section className="container mx-auto flex h-full flex-col px-6 py-8">
        <h1 className={`${homeMadeApple.className} text-primary text-3xl`}>
          My Book
        </h1>
        <div className="flex h-full flex-1 items-center justify-center">
          <h1 className={`${homeMadeApple.className} text-primary text-6xl`}>
            Coming Soon
          </h1>
        </div>
      </section>
    </div>
  );
}
