import React from "react";

export default function InstructionList({ steps }: { steps: string[] }) {
  return (
    <div className="divide-y divide-gray-300">
      {steps.map((step, index) => (
        <div
          key={index}
          className={`flex gap-6 px-6 py-8 ${index % 2 === 0 ? "bg-[#f5f1ea]/50" : "bg-[#ebe5dc]/50"} `}
        >
          <p className="max-w-2xl leading-relaxed text-gray-800">{step}</p>
        </div>
      ))}
    </div>
  );
}
