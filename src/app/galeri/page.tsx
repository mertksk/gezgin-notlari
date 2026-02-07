import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Camera, MapPin, Calendar } from "lucide-react";
import { getAllGalleries } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import { formatDateShort } from "@/lib/utils";
import { UI_TEXT } from "@/lib/constants";

export const metadata: Metadata = {
  title: UI_TEXT.photoGallery,
};

export default async function GaleriPage() {
  const galleries = await getAllGalleries();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-serif text-3xl font-bold text-stone-900 mb-8">
        {UI_TEXT.photoGallery}
      </h1>

      {galleries.length === 0 ? (
        <p className="text-stone-500">Henüz galeri eklenmemiş.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleries.map((gallery) => (
            <Link
              key={gallery._id}
              href={`/galeri/${gallery.slug.current}`}
              className="group bg-white rounded-xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-md transition-shadow"
            >
              {gallery.coverImage && (
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={urlFor(gallery.coverImage).width(600).height(450).url()}
                    alt={gallery.title}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-5">
                <h2 className="font-serif text-lg font-bold text-stone-900 group-hover:text-terracotta transition-colors mb-2">
                  {gallery.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-stone-400">
                  {gallery.photos && (
                    <span className="flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5" />
                      {gallery.photos.length} {UI_TEXT.photos}
                    </span>
                  )}
                  {gallery.date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDateShort(gallery.date)}
                    </span>
                  )}
                  {gallery.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {gallery.location}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
