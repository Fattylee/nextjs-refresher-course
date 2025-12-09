import React from "react";

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="p-5 bg-green-400 m-2">Dashboard header</header>
      {children}
      <footer className="p-5 bg-red-400 m-2">Dashboard footer</footer>
    </div>
  );
}
