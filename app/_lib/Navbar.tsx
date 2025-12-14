"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const pages = [
  "home",
  "about",
  "dashboard",
  "products",
  "articles",
  "complex-dashboard",
];
export default function Navbar() {
  const pathName = usePathname();
  const [input, setInput] = useState("");
  return (
    <div>
      <input
        type="text"
        placeholder="Enter your text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="p-4"
      />
      <h1 className="text-3xl py-3.5">{input}</h1>
      {pages.map((page) => {
        const isActive = pathName === (page === "home" ? "/" : `/${page}`);
        return (
          <Link
            key={page}
            href={page === "home" ? "/" : `/${page}`}
            className={
              isActive
                ? "font-bold underline m-2 p-2 border-2 rounded-lg bg-white"
                : "m-2 p-2 border-2 rounded-lg bg-white"
            }
          >
            {page.charAt(0).toUpperCase() + page.slice(1)}
          </Link>
        );
      })}
    </div>
  );
}
