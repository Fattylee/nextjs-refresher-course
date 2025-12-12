"use client";
export default function ErrorArticle({ error }: { error: Error }) {
  return <div>ErrorArticle From Root Page: {error.message}</div>;
}
