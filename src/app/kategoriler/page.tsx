import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Trees, UtensilsCrossed, Landmark, Waves, Route, Folder } from "lucide-react";
import { getAllCategories } from "@/lib/sanity/queries";
import PageLayout from "@/components/PageLayout";
import { UI_TEXT } from "@/lib/constants";

export const metadata: Metadata = {
  title: UI_TEXT.categories,
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2,
  Trees,
  UtensilsCrossed,
  Landmark,
  Waves,
  Route,
};

export default async function KategorilerPage() {
  const categories = await getAllCategories();

  return (
    <PageLayout>
      <div>
        <h1 className="font-serif text-3xl font-bold text-stone-900 mb-8">
          {UI_TEXT.categories}
        </h1>

        {categories.length === 0 ? (
          <p className="text-stone-500">Henüz kategori eklenmemiş.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const Icon = (cat.icon && iconMap[cat.icon]) || Folder;
              return (
                <Link
                  key={cat._id}
                  href={`/kategoriler/${cat.slug.current}`}
                  className="group bg-white rounded-xl p-6 shadow-sm border border-stone-200 hover:shadow-md hover:border-terracotta/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-amber-50 text-terracotta flex items-center justify-center mb-4 group-hover:bg-terracotta group-hover:text-white transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-serif text-lg font-bold text-stone-900 group-hover:text-terracotta transition-colors mb-1">
                    {cat.name}
                  </h2>
                  {cat.description && (
                    <p className="text-sm text-stone-500 line-clamp-2 mb-3">
                      {cat.description}
                    </p>
                  )}
                  {cat.postCount != null && (
                    <span className="text-xs text-stone-400">
                      {cat.postCount} {UI_TEXT.postsInCategory}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
