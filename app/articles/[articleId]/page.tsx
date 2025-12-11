"use client";

import { use } from "react";

export default function ArticleDetails({
  params,
  searchParams,
}: {
  params: Promise<{ articleId: string }>;
  searchParams: Promise<{ lang?: string }>;
}) {
  const { articleId } = use(params);
  const { lang } = use(searchParams);
  return (
    <>
      <div>ArticleDetails Title: {articleId}</div>
      <div>ArticleDetails Language: {lang}</div>
    </>
  );
}
