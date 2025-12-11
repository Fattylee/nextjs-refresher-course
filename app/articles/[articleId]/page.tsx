"use client";
// ysa"{|>|) => add parentheses around surrounding quotes
// ds" => delete surrounding quotes
// yat => yank surrounding tags
// dat => delete surrounding tags
// ysi" => surround with quotes
// ysi' => surround with single quotes
// yst => surround with tags

import Link from "next/link";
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
      <div>
        Change Lagnguage to:
        <Link href={`/articles/${articleId}?lang=en`}>English</Link>
        <Link href={`/articles/${articleId}?lang=ar`}>| Arabic</Link>
        <Link href={`/articles/${articleId}?lang=fr`}>| French</Link>
      </div>
    </>
  );
}
