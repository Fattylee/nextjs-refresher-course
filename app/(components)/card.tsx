import React from "react";

export default function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-amber-800 p-18 rounded-lg text-white max-w-lg max-h-full mb-4 shadow-lg shadow-amber-200">
      {children}
    </div>
  );
}
