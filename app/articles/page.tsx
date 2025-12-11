import Link from "next/link";
import React from "react";

export default function ArticleNews() {
  return (
    <div>
      ArticleNews
      <p>
        <Link href={"/articles/latest-news-flash?lang=en"}>
          Latest News Flash in Eng
        </Link>
      </p>
      <p>
        <Link href={"/articles/latest-news-flash?lang=ar"}>
          Latest News Flash in Arabic
        </Link>
      </p>
      <p>
        <Link href={"/articles/latest-news-flash?lang=fr"}>
          Latest News Flash in French
        </Link>
      </p>
    </div>
  );
}
