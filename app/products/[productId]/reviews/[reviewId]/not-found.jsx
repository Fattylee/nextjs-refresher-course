"use client";
import { usePathname } from "next/navigation";

export default function PageNotFound() {
  const pathName = usePathname();
  return (
    <div>
      Page Not Found In In Product Review page
      <h1>{pathName?.split("/")[2]}</h1>
      <h1>{JSON.stringify(pathName?.split("/")[4])}</h1>
    </div>
  );
}
