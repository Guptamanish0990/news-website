
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {

  if (totalPages <= 1) return null;

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className="flex flex-wrap justify-center items-center gap-2 mt-12">

      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="flex items-center gap-1 border rounded-md px-3 py-2 bg-white disabled:opacity-40"
      >
        <ChevronLeft size={18} />
        Previous
      </button>

      {pages.map((page) => (
        <button
          key={page}
          aria-current={
            currentPage === page ? "page" : undefined
          }
          onClick={() => onPageChange(page)}
          className={`w-10 h-10 rounded-md border ${
            currentPage === page
              ? "bg-red-600 text-white border-red-600"
              : "bg-white hover:bg-gray-200"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="flex items-center gap-1 border rounded-md px-3 py-2 bg-white disabled:opacity-40"
      >
        Next
        <ChevronRight size={18} />
      </button>

    </div>
  );
}
