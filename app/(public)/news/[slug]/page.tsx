"use client";

import {
  Suspense,
  useSyncExternalStore,
} from "react";

import Link from "next/link";
import Image from "next/image";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  User,
  Newspaper,
} from "lucide-react";

import type { NewsArticle } from "@/types/news";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("storage", callback);
  };
}

function ArticleDetails() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();

  const savedArticle = useSyncExternalStore(
    subscribe,
    () => sessionStorage.getItem(`news:${slug}`),
    () => undefined
  );

  if (savedArticle === undefined) {
    return (
      <p className="text-center py-20">
        Loading article...
      </p>
    );
  }

  let article: NewsArticle | null = null;

  try {
    article = savedArticle
      ? JSON.parse(savedArticle)
      : null;
  } catch {
    article = null;
  }

  if (!article) {
    return (
      <div className="text-center py-20">

        <h1 className="text-3xl font-bold">
          Article Not Found
        </h1>

        <Link
          href="/"
          className="inline-block mt-5 bg-red-600 text-white px-6 py-3 rounded-lg"
        >
          Back to Homepage
        </Link>

      </div>
    );
  }

  const preview = (
    article.content || ""
  )
    .replace(/\s*\[\+\d+\s+chars\]\s*$/, "")
    .trim();

  const description =
    article.description?.trim() || "";

  const hasAdditionalContent =
    preview &&
    !description.includes(preview) &&
    !preview.includes(description);

  const validUrl =
    /^https?:\/\//i.test(article.url);

  return (
    <main className="bg-gray-100 text-gray-900 py-8 px-4">

      <article className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm p-5 md:p-10">

        {/* Back Button */}

        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-red-600 mb-6 hover:underline"
        >
          <ArrowLeft size={18} />
          Back to News
        </button>

        {/* News Source */}

        <span className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-3 py-1 rounded-md text-sm font-semibold">

          <Newspaper size={16} />

          {article.source.name}

        </span>

        {/* Article Title */}

        <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mt-5">
          {article.title}
        </h1>

        {/* Author and Date */}

        <div className="flex flex-wrap items-center gap-5 text-gray-500 text-sm mt-5 mb-7">

          <span className="flex items-center gap-2">
            <User size={16} />
            {article.author || article.source.name}
          </span>

          <span className="flex items-center gap-2">
            <CalendarDays size={16} />

            {new Date(
              article.publishedAt
            ).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}

          </span>

        </div>

        {/* Article Image */}

        {article.urlToImage &&
          /^https?:\/\//i.test(article.urlToImage) && (

          <Image
            src={article.urlToImage}
            alt={article.title}
            width={1200}
            height={700}
            unoptimized
            className="w-full h-auto max-h-[500px] object-cover rounded-xl"
          />

        )}

        {/* Article Description */}

        <section className="mt-8">

          <h2 className="text-2xl font-bold mb-4">
            News Overview
          </h2>

          <p className="text-lg leading-8 text-gray-700">

            {description ||
              preview ||
              "No article preview available."}

          </p>

        </section>

        {/* Additional Available Content */}

        {description && preview.includes(description)
          && preview !== description && (

          <section className="mt-6">

            <p className="text-lg leading-8 text-gray-700">
              {preview.replace(description, "").trim()}
            </p>

          </section>

        )}

        {description && hasAdditionalContent && (

          <section className="mt-8">

            <h2 className="text-2xl font-bold mb-4">
              Article Preview
            </h2>

            <p className="text-lg leading-8 text-gray-700 whitespace-pre-line">
              {preview}
            </p>

          </section>

        )}

        {/* Original Publisher */}

        <div className="mt-8 border-l-4 border-red-600 bg-gray-50 p-4">

          <p className="text-sm text-gray-600">

            Original publisher:{" "}

            <span className="font-bold text-gray-900">
              {article.source.name}
            </span>

          </p>

        </div>

        {/* Continue Reading */}

        {validUrl && (

          <section className="mt-8 bg-gray-100 rounded-xl p-6 text-center">

            <h2 className="text-xl font-bold">
              Want to read the complete story?
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Continue reading the full article on the
              original publisher&apos;s website.
            </p>

            <a
              href={article.url}
              className="inline-flex items-center justify-center gap-2 mt-5 bg-red-600 hover:bg-red-700 text-white px-7 py-3 rounded-lg font-semibold transition-colors"
            >

              Continue Reading

              <ArrowUpRight size={18} />

            </a>

          </section>

        )}

      </article>

    </main>
  );
}

export default function NewsDetailsPage() {
  return (
    <Suspense
      fallback={
        <p className="text-center py-20">
          Loading news...
        </p>
      }
    >
      <ArticleDetails />
    </Suspense>
  );
}