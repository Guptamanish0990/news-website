
"use client";

import { useEffect, useState } from "react";
import NewsCard from "@/components/NewsCard";
import SearchBar from "@/components/SearchBar";
import Pagination from "@/components/Pagination";
import { NewsArticle } from "@/types/news";

interface NewsFeedProps {
  category: string;
}

export default function NewsFeed({
  category,
}: NewsFeedProps) {

  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const pageSize = 10;

  const totalPages = Math.ceil(totalResults / pageSize);

  useEffect(() => {

    const controller = new AbortController();

    const fetchNews = async () => {
      setLoading(true);
      setError("");
      setArticles([]);

      try {

        const params = new URLSearchParams({
          category,
          q: query,
          page: String(page),
        });

        const response = await fetch(
          `/api/news?${params.toString()}`,
          { signal: controller.signal }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch news");
        }

        setArticles(data.articles || []);
        setTotalResults(data.totalResults || 0);

      } catch (err) {

        if (controller.signal.aborted) return;

        setError(
          err instanceof Error ? err.message : "Error loading news"
        );

        setTotalResults(0);

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    };

    fetchNews();

    return () => controller.abort();

  }, [category, query, page]);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);

    document.getElementById("news-feed")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div id="news-feed">

      <SearchBar
        category={category}
        onSearch={handleSearch}
      />

      {!loading && !error && (
        <p className="text-gray-600 mb-6">
          {totalResults} available results
          {query && ` for "${query}"`}
        </p>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse bg-white p-4 rounded-xl"
            >
              <div className="h-52 bg-gray-200 rounded-lg" />
              <div className="h-5 bg-gray-200 rounded mt-4" />
              <div className="h-4 bg-gray-200 rounded mt-3" />
            </div>
          ))}

        </div>
      )}

      {error && (
        <p className="bg-red-100 text-red-600 rounded-lg p-4">
          {error}
        </p>
      )}

      {!loading && !error && articles.length === 0 && (
        <p className="text-center py-10 text-gray-600">
          No news articles found.
        </p>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {articles.map((article, index) => (
              <NewsCard
                key={`${article.url}-${index}`}
                article={article}
              />
            ))}

          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}

    </div>
  );
}
