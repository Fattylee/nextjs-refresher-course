import Link from "next/link";
import React from "react";

export default function ProductList() {
  return (
    <div>
      <div>ProductList</div>
      <Link href="/products/1">Go to Product 1</Link>
      <Link href="/products/2">Go to Product 2</Link>
      <Link href="/products/3">Go to Product 3</Link>
      <Link href="/products/4" replace>
        Go to Product 4
      </Link>
      <Link href="/products/5">Go to Product 5</Link>
      <p>Product 1</p>
      <p>Product 2</p>
      <p>Product 3</p>
      <p>Product 4</p>
      <p>Product 5</p>
    </div>
  );
}
