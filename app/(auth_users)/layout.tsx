import React from "react";

export const metadata = {
  title: "Auth user Page",
  description: "This is the layout for auth users",
};
export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="p-5 bg-green-400 m-2">
        Dashboard and About header
      </header>
      {children}
      <footer className="p-5 bg-red-400 m-2">Dashboard and About footer</footer>
    </div>
  );
}
