import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin } from "lucide-react";
import type { Post } from "@/types";
import { urlFor } from "@/lib/sanity/image";
import { formatDateShort } from "@/lib/utils";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group bg-white rounded-xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-md transition-shadow duration-300">
      <Link href={`/yazilar/${post.slug.current}`}>
        {post.coverImage && (
          <div className="aspect-[16/10] overflow-hidden">
            <Image
              src={urlFor(post.coverImage).width(640).height(400).url()}
              alt={post.title}
              width={640}
              height={400}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        )}
      </Link>

      <div className="p-5">
        {post.category && (
          <Link
            href={`/kategoriler/${post.category.slug.current}`}
            className="inline-block text-xs font-semibold uppercase tracking-wider text-terracotta bg-amber-50 px-2.5 py-1 rounded-full mb-3 hover:bg-amber-100 transition-colors"
          >
            {post.category.name}
          </Link>
        )}

        <Link href={`/yazilar/${post.slug.current}`}>
          <h2 className="font-serif text-lg font-bold text-stone-900 group-hover:text-terracotta transition-colors line-clamp-2 mb-2">
            {post.title}
          </h2>
        </Link>

        {post.excerpt && (
          <p className="text-sm text-stone-500 line-clamp-2 mb-4">
            {post.excerpt}
          </p>
        )}

        <div className="flex items-center gap-4 text-xs text-stone-400">
          {post.publishedAt && (
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatDateShort(post.publishedAt)}
            </span>
          )}
          {post.location && (
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" />
              {post.location}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
