"use client";
export default function ErrorArticle({ error }: { error: Error }) {
  return <div>ErrorArticle {error.message}</div>;
}
