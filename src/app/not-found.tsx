import Link from "next/link";
import { Home } from "lucide-react";
import { UI_TEXT } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 text-center">
      <h1 className="font-serif text-6xl font-bold text-stone-300 mb-4">404</h1>
      <h2 className="font-serif text-2xl font-bold text-stone-900 mb-3">
        {UI_TEXT.notFound}
      </h2>
      <p className="text-stone-500 mb-8 max-w-md mx-auto">
        {UI_TEXT.notFoundDesc}
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-dark text-white px-6 py-3 rounded-lg font-medium transition-colors"
      >
        <Home className="w-4 h-4" />
        {UI_TEXT.goHome}
      </Link>
    </div>
  );
}
