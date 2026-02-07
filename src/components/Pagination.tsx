"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { UI_TEXT } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  function pageHref(page: number) {
    return page === 1 ? basePath : `${basePath}?sayfa=${page}`;
  }

  return (
    <nav className="flex items-center justify-center gap-2 mt-10">
      {currentPage > 1 && (
        <Link
          href={pageHref(currentPage - 1)}
          className="flex items-center gap-1 px-3 py-2 text-sm text-stone-600 hover:text-terracotta transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          {UI_TEXT.previousPage}
        </Link>
      )}

      {pages.map((page) => (
        <Link
          key={page}
          href={pageHref(page)}
          className={cn(
            "w-10 h-10 flex items-center justify-center rounded-lg text-sm font-medium transition-colors",
            page === currentPage
              ? "bg-terracotta text-white"
              : "text-stone-600 hover:bg-stone-100"
          )}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link
          href={pageHref(currentPage + 1)}
          className="flex items-center gap-1 px-3 py-2 text-sm text-stone-600 hover:text-terracotta transition-colors"
        >
          {UI_TEXT.nextPage}
          <ChevronRight className="w-4 h-4" />
        </Link>
      )}
    </nav>
  );
}
