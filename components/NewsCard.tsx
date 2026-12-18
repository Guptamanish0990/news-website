"use client";

import type { NewsArticle } from "@/types/news";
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
    <article className="bg-white text-gray-900 border border-gray-200 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">

      {/* News Image */}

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
          <div className="h-56 bg-gray-200 text-gray-600 flex items-center justify-center">
            No Image Available
          </div>
        )}
      </Link>

      {/* News Content */}

      <div className="p-5 flex flex-col flex-1">

        {/* News Source */}

        <span className="text-sm text-red-600 font-semibold">
          {article.source.name}
        </span>

        {/* News Title */}

        <h2 className="mt-2 text-xl font-bold text-gray-900 leading-snug line-clamp-2">

          <Link
            href={`/news/${slug}`}
            prefetch={false}
            onClick={saveArticle}
            className="text-gray-900 hover:text-red-600 transition-colors"
          >
            {article.title}
          </Link>

        </h2>

        {/* News Description */}

        <p className="text-gray-600 text-sm leading-relaxed mt-3 line-clamp-3">
          {article.description || "No description available."}
        </p>

        {/* Published Date */}

        <p className="text-gray-500 text-xs mt-3">

          {new Date(
            article.publishedAt
          ).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}

        </p>

        {/* Read News Button */}

        <div className="mt-auto pt-4">

          <Link
            href={`/news/${slug}`}
            prefetch={false}
            onClick={saveArticle}
            className="inline-flex items-center justify-center bg-red-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg hover:bg-red-700 transition-colors"
          >
            Read News →
          </Link>

        </div>

      </div>

    </article>
  );
}