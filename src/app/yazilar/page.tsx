import type { Metadata } from "next";
import { getAllPosts } from "@/lib/sanity/queries";
import PostGrid from "@/components/PostGrid";
import Pagination from "@/components/Pagination";
import PageLayout from "@/components/PageLayout";
import { UI_TEXT, POSTS_PER_PAGE } from "@/lib/constants";

export const metadata: Metadata = {
  title: UI_TEXT.allPosts,
};

export default async function YazilarPage({
  searchParams,
}: {
  searchParams: Promise<{ sayfa?: string }>;
}) {
  const params = await searchParams;
  const currentPage = Number(params.sayfa) || 1;
  const allPosts = await getAllPosts();
  const totalPages = Math.ceil(allPosts.length / POSTS_PER_PAGE);
  const posts = allPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <PageLayout>
      <div>
        <h1 className="font-serif text-3xl font-bold text-stone-900 mb-8">
          {UI_TEXT.allPosts}
        </h1>
        <PostGrid posts={posts} />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath="/yazilar"
        />
      </div>
    </PageLayout>
  );
}
