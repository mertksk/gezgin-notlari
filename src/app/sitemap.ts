import type { MetadataRoute } from "next";
import { getAllPosts, getAllCategories, getAllGalleries } from "@/lib/sanity/queries";
import { SITE_CONFIG } from "@/lib/constants";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, categories, galleries] = await Promise.all([
    getAllPosts(),
    getAllCategories(),
    getAllGalleries(),
  ]);

  const staticPages = [
    { url: SITE_CONFIG.url, lastModified: new Date(), priority: 1 },
    { url: `${SITE_CONFIG.url}/yazilar`, lastModified: new Date(), priority: 0.8 },
    { url: `${SITE_CONFIG.url}/kategoriler`, lastModified: new Date(), priority: 0.7 },
    { url: `${SITE_CONFIG.url}/galeri`, lastModified: new Date(), priority: 0.7 },
    { url: `${SITE_CONFIG.url}/harita`, lastModified: new Date(), priority: 0.7 },
    { url: `${SITE_CONFIG.url}/hakkimda`, lastModified: new Date(), priority: 0.5 },
  ];

  const postPages = posts.map((post) => ({
    url: `${SITE_CONFIG.url}/yazilar/${post.slug.current}`,
    lastModified: new Date(post.publishedAt),
    priority: 0.6,
  }));

  const categoryPages = categories.map((cat) => ({
    url: `${SITE_CONFIG.url}/kategoriler/${cat.slug.current}`,
    lastModified: new Date(),
    priority: 0.5,
  }));

  const galleryPages = galleries.map((g) => ({
    url: `${SITE_CONFIG.url}/galeri/${g.slug.current}`,
    lastModified: new Date(g.date),
    priority: 0.5,
  }));

  return [...staticPages, ...postPages, ...categoryPages, ...galleryPages];
}
