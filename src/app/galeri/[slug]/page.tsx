import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Calendar, Camera } from "lucide-react";
import { getGalleryBySlug, getAllGalleries } from "@/lib/sanity/queries";
import { urlFor } from "@/lib/sanity/image";
import { formatDate } from "@/lib/utils";
import GalleryLightbox from "@/components/GalleryLightbox";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const gallery = await getGalleryBySlug(slug);
  if (!gallery) return {};
  return {
    title: gallery.title,
    description: gallery.description,
  };
}

export async function generateStaticParams() {
  const galleries = await getAllGalleries();
  return galleries.map((g) => ({ slug: g.slug.current }));
}

export default async function GaleriDetailPage({ params }: Props) {
  const { slug } = await params;
  const gallery = await getGalleryBySlug(slug);

  if (!gallery) notFound();

  const photos = (gallery.photos || []).map((photo) => ({
    src: urlFor(photo.image).width(1200).url(),
    width: 1200,
    height: 800,
    caption: photo.caption,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Link
        href="/galeri"
        className="inline-flex items-center gap-1 text-sm text-stone-500 hover:text-terracotta transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Tüm Galeriler
      </Link>

      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold text-stone-900 mb-4">
          {gallery.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-stone-500 mb-4">
          {gallery.photos && (
            <span className="flex items-center gap-1.5">
              <Camera className="w-4 h-4" />
              {gallery.photos.length} fotoğraf
            </span>
          )}
          {gallery.date && (
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(gallery.date)}
            </span>
          )}
          {gallery.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {gallery.location}
            </span>
          )}
        </div>

        {gallery.description && (
          <p className="text-stone-600 max-w-3xl">{gallery.description}</p>
        )}
      </div>

      <GalleryLightbox photos={photos} />
    </div>
  );
}
