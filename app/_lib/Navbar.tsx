"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const pages = ["home", "about", "dashboard", "products", "articles"];
export default function Navbar() {
  const pathName = usePathname();
  return (
    <div>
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
