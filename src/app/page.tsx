import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Map, Camera } from "lucide-react";
import {
  getFeaturedPosts,
  getRecentPosts,
  getAllGalleries,
} from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import PostGrid from "@/components/PostGrid";
import { UI_TEXT, SITE_CONFIG } from "@/lib/constants";
import { formatDateShort } from "@/lib/utils";

export default async function HomePage() {
  const [featuredPosts, recentPosts, galleries] = await Promise.all([
    getFeaturedPosts(),
    getRecentPosts(6),
    getAllGalleries(),
  ]);

  const hero = featuredPosts[0];

  return (
    <div>
      {/* Hero Section */}
      {hero ? (
        <section className="relative bg-stone-900">
          {hero.coverImage && (
            <Image
              src={urlFor(hero.coverImage).width(1920).height(800).url()}
              alt={hero.title}
              width={1920}
              height={800}
              priority
              className="w-full h-[60vh] min-h-[400px] max-h-[600px] object-cover opacity-60"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-12 max-w-7xl mx-auto">
            {hero.category && (
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-amber-300 bg-amber-900/40 px-3 py-1 rounded-full mb-4">
                {hero.category.name}
              </span>
            )}
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white mb-3 max-w-3xl">
              {hero.title}
            </h1>
            {hero.excerpt && (
              <p className="text-stone-300 text-lg mb-6 max-w-2xl line-clamp-2">
                {hero.excerpt}
              </p>
            )}
            <Link
              href={`/yazilar/${hero.slug.current}`}
              className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta-dark text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              {UI_TEXT.readMore}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      ) : (
        <section className="bg-gradient-to-br from-amber-50 to-stone-100 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-900 mb-4">
              {SITE_CONFIG.name}
            </h1>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              {SITE_CONFIG.description}
            </p>
          </div>
        </section>
      )}

      {/* Recent Posts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl font-bold text-stone-900">
            {UI_TEXT.recentPosts}
          </h2>
          <Link
            href="/yazilar"
            className="inline-flex items-center gap-1 text-sm font-medium text-terracotta hover:text-terracotta-dark transition-colors"
          >
            {UI_TEXT.viewAll}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <PostGrid posts={recentPosts} />
      </section>

      {/* Gallery Showcase */}
      {galleries.length > 0 && (
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-2xl font-bold text-stone-900">
                {UI_TEXT.galleryShowcase}
              </h2>
              <Link
                href="/galeri"
                className="inline-flex items-center gap-1 text-sm font-medium text-terracotta hover:text-terracotta-dark transition-colors"
              >
                {UI_TEXT.viewAll}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 snap-x">
              {galleries.slice(0, 6).map((gallery) => (
                <Link
                  key={gallery._id}
                  href={`/galeri/${gallery.slug.current}`}
                  className="shrink-0 w-72 group"
                >
                  {gallery.coverImage && (
                    <div className="aspect-[4/3] rounded-xl overflow-hidden mb-3">
                      <Image
                        src={urlFor(gallery.coverImage)
                          .width(400)
                          .height(300)
                          .url()}
                        alt={gallery.title}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <h3 className="font-medium text-stone-900 group-hover:text-terracotta transition-colors">
                    {gallery.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-stone-400 mt-1">
                    <Camera className="w-3.5 h-3.5" />
                    {gallery.photos?.length || 0} {UI_TEXT.photos}
                    {gallery.date && (
                      <>
                        <span className="text-stone-300">·</span>
                        {formatDateShort(gallery.date)}
                      </>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Map CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <Link
          href="/harita"
          className="block bg-gradient-to-r from-stone-800 to-stone-900 rounded-2xl p-8 md:p-12 text-white hover:from-stone-700 hover:to-stone-800 transition-all group"
        >
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-terracotta/20 flex items-center justify-center shrink-0 group-hover:bg-terracotta/30 transition-colors">
              <Map className="w-8 h-8 text-terracotta-light" />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold mb-2">
                {UI_TEXT.travelMap}
              </h2>
              <p className="text-stone-400 group-hover:text-stone-300 transition-colors">
                {UI_TEXT.mapCta}
              </p>
            </div>
            <ArrowRight className="w-6 h-6 ml-auto shrink-0 text-stone-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </div>
        </Link>
      </section>
    </div>
  );
}
