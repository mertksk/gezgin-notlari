import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { UI_TEXT } from "@/lib/constants";
import { getAllCategories, getRecentPosts } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import { formatDateShort } from "@/lib/utils";

export default async function Sidebar() {
  const [categories, recentPosts] = await Promise.all([
    getAllCategories(),
    getRecentPosts(4),
  ]);

  return (
    <aside className="space-y-8">
      {/* About Mini Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
        <h3 className="font-serif text-lg font-bold text-stone-900 mb-3">
          {UI_TEXT.about}
        </h3>
        <p className="text-sm text-stone-600 leading-relaxed mb-4">
          Merhaba! Ben bir gezgin. Türkiye ve dünyanın dört bir yanından gezi
          notlarımı, fotoğraflarımı ve rotalarımı burada paylaşıyorum.
        </p>
        <Link
          href="/hakkimda"
          className="inline-flex items-center gap-1 text-sm font-medium text-terracotta hover:text-terracotta-dark transition-colors"
        >
          Daha fazla <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
          <h3 className="font-serif text-lg font-bold text-stone-900 mb-4">
            {UI_TEXT.categories}
          </h3>
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li key={cat._id}>
                <Link
                  href={`/kategoriler/${cat.slug.current}`}
                  className="flex items-center justify-between py-1.5 text-sm text-stone-600 hover:text-terracotta transition-colors group"
                >
                  <span className="group-hover:translate-x-1 transition-transform">
                    {cat.name}
                  </span>
                  {cat.postCount != null && (
                    <span className="text-xs text-stone-400 bg-stone-100 px-2 py-0.5 rounded-full">
                      {cat.postCount}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recent Posts */}
      {recentPosts.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-stone-200">
          <h3 className="font-serif text-lg font-bold text-stone-900 mb-4">
            {UI_TEXT.recentPosts}
          </h3>
          <ul className="space-y-4">
            {recentPosts.map((post) => (
              <li key={post._id}>
                <Link
                  href={`/yazilar/${post.slug.current}`}
                  className="flex gap-3 group"
                >
                  {post.coverImage && (
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={urlFor(post.coverImage).width(128).height(128).url()}
                        alt={post.title}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h4 className="text-sm font-medium text-stone-800 group-hover:text-terracotta transition-colors line-clamp-2">
                      {post.title}
                    </h4>
                    <time className="text-xs text-stone-400 mt-1 block">
                      {formatDateShort(post.publishedAt)}
                    </time>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
