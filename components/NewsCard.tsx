
"use client";

import { NewsArticle } from "@/types/news";
import Link from "next/link";

export default function NewsCard({
  article,
}: {
  article: NewsArticle;
}) {

  const titleSlug = article.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);

  const hash = Array.from(article.url).reduce(
    (value, char) =>
      (Math.imul(31, value) + char.charCodeAt(0)) | 0,
    0
  );

  const slug = `${titleSlug}-${(hash >>> 0).toString(36)}`;

  const saveArticle = () => {
    sessionStorage.setItem(
      `news:${slug}`,
      JSON.stringify(article)
    );
  };

  return (
    <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">

      <Link
        href={`/news/${slug}`}
        prefetch={false}
        onClick={saveArticle}
      >
        {article.urlToImage ? (
  <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src={article.urlToImage}
      alt={article.title}
      loading="lazy"
      className="w-full h-56 object-cover"
    />
  </>
) : (
  <div className="h-56 bg-gray-200 flex items-center justify-center">
    No Image Available
  </div>
)}
      </Link>

      <div className="p-5">

        <span className="text-sm text-red-600 font-semibold">
          {article.source.name}
        </span>

        <h2 className="mt-2 text-xl font-bold line-clamp-2">

          <Link
            href={`/news/${slug}`}
            prefetch={false}
            onClick={saveArticle}
          >
            {article.title}
          </Link>

        </h2>

        <p className="text-gray-600 mt-3 line-clamp-3">
          {article.description}
        </p>

        <p className="text-gray-400 text-sm mt-3">
          {new Date(article.publishedAt).toLocaleDateString()}
        </p>

        <Link
          href={`/news/${slug}`}
          prefetch={false}
          onClick={saveArticle}
          className="inline-block bg-red-600 text-white px-4 py-2 rounded-lg mt-4 hover:bg-red-700"
        >
          Read News →
        </Link>

      </div>

    </article>
  );
}
