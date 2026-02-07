import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCategoryBySlug,
  getPostsByCategory,
  getAllCategories,
} from "@/lib/sanity/queries";
import PostGrid from "@/components/PostGrid";
import PageLayout from "@/components/PageLayout";

interface Props {
  params: Promise<{ kategori: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { kategori } = await params;
  const category = await getCategoryBySlug(kategori);
  if (!category) return {};
  return {
    title: category.name,
    description: category.description,
  };
}

export async function generateStaticParams() {
  const categories = await getAllCategories();
  return categories.map((cat) => ({ kategori: cat.slug.current }));
}

export default async function KategoriPage({ params }: Props) {
  const { kategori } = await params;
  const [category, posts] = await Promise.all([
    getCategoryBySlug(kategori),
    getPostsByCategory(kategori),
  ]);

  if (!category) notFound();

  return (
    <PageLayout>
      <div>
        <h1 className="font-serif text-3xl font-bold text-stone-900 mb-2">
          {category.name}
        </h1>
        {category.description && (
          <p className="text-stone-500 mb-8">{category.description}</p>
        )}
        <PostGrid posts={posts} />
      </div>
    </PageLayout>
  );
}
