
"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  category: string;
}

export default function SearchBar({
  onSearch,
  category,
}: SearchBarProps) {

  const [query, setQuery] = useState("");

  const handleSubmit = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    onSearch(query.trim());
  };

  const handleClear = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 mb-8"
    >
      <div className="relative flex-1">

        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${
            category === "general" ? "" : category
          } news...`}
          maxLength={100}
          aria-label="Search news"
          className="w-full border border-gray-300 bg-white rounded-lg py-3 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-red-500"
        />

        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
          >
            <X size={18} />
          </button>
        )}

      </div>

      <button
        type="submit"
        className="bg-red-600 hover:bg-red-700 text-white px-6 rounded-lg font-semibold"
      >
        Search
      </button>

    </form>
  );
}
