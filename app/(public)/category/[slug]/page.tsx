import { Suspense } from "react";
import { notFound } from "next/navigation";
import NewsFeed from "@/components/NewsFeed";

const categories = [
  "politics",
  "business",
  "technology",
  "sports",
  "entertainment",
  "world",
];

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return categories.map((slug) => ({
    slug,
  }));
}

// Category Content

async function CategoryContent({
  params,
}: CategoryPageProps) {
  const { slug } = await params;

  if (!categories.includes(slug)) {
    notFound();
  }

  const categoryName =
    slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">

      <div className="border-l-4 border-red-600 pl-4 mb-8">

        <h1 className="text-3xl md:text-4xl font-bold">
          {categoryName} News
        </h1>

        <p className="text-gray-500 mt-2">
          Explore the latest {categoryName.toLowerCase()} news.
        </p>

      </div>

      <NewsFeed key={slug} category={slug} />

    </section>
  );
}

// Loading Skeleton

function CategorySkeleton() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8 animate-pulse">

      <div className="h-10 w-64 bg-gray-200 rounded mb-4" />
      <div className="h-4 w-48 bg-gray-200 rounded mb-8" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {Array.from({ length: 6 }, (_, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl overflow-hidden"
          >
            <div className="h-48 bg-gray-200" />

            <div className="p-4 space-y-3">
              <div className="h-5 bg-gray-200 rounded" />
              <div className="h-4 bg-gray-200 rounded w-3/4" />
              <div className="h-4 bg-gray-200 rounded w-1/2" />
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

// Main Category Page

export default function CategoryPage({
  params,
}: CategoryPageProps) {
  return (
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}