import Image from "next/image";
import Link from "next/link";
import { Calendar, MapPin, Clock, ArrowLeft } from "lucide-react";
import type { Post } from "@/types";
import { urlFor } from "@/lib/sanity/image";
import { formatDate, estimateReadingTime, portableTextToPlainText } from "@/lib/utils";
import { UI_TEXT } from "@/lib/constants";

interface PostHeaderProps {
  post: Post;
}

export default function PostHeader({ post }: PostHeaderProps) {
  const readingTime = post.body
    ? estimateReadingTime(portableTextToPlainText(post.body))
    : 0;

  return (
    <div className="mb-8">
      <Link
        href="/yazilar"
        className="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-terracotta transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        {UI_TEXT.allPosts}
      </Link>

      {post.coverImage && (
        <div className="aspect-[21/9] rounded-xl overflow-hidden mb-6">
          <Image
            src={urlFor(post.coverImage).width(1200).height(514).url()}
            alt={post.title}
            width={1200}
            height={514}
            priority
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {post.category && (
        <Link
          href={`/kategoriler/${post.category.slug.current}`}
          className="inline-block text-xs font-semibold uppercase tracking-wider text-terracotta bg-amber-50 px-3 py-1 rounded-full mb-4 hover:bg-amber-100 transition-colors"
        >
          {post.category.name}
        </Link>
      )}

      <h1 className="font-serif text-3xl md:text-4xl font-bold text-stone-900 mb-4">
        {post.title}
      </h1>

      <div className="flex flex-wrap items-center gap-4 text-sm text-stone-500">
        {post.publishedAt && (
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {formatDate(post.publishedAt)}
          </span>
        )}
        {readingTime > 0 && (
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {readingTime} {UI_TEXT.readingTime}
          </span>
        )}
        {post.location && (
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4" />
            {post.location}
          </span>
        )}
      </div>
    </div>
  );
}
