import { client } from "./client";
import type { Post, Category, Gallery, MapRoute } from "@/types";

const postFields = `
  _id,
  title,
  slug,
  excerpt,
  coverImage,
  publishedAt,
  featured,
  location,
  coordinates,
  tags,
  "category": category->{_id, name, slug, icon, description}
`;

const postWithBodyFields = `
  ${postFields},
  body
`;

async function fetchOrEmpty<T>(
  query: string,
  params: Record<string, unknown> = {},
  tags: string[] = []
): Promise<T> {
  if (!client) return [] as unknown as T;
  return client.fetch(query, params, { next: { tags } });
}

async function fetchOrNull<T>(
  query: string,
  params: Record<string, unknown> = {},
  tags: string[] = []
): Promise<T | null> {
  if (!client) return null;
  return client.fetch(query, params, { next: { tags } });
}

export async function getAllPosts(): Promise<Post[]> {
  return fetchOrEmpty(
    `*[_type == "post"] | order(publishedAt desc) { ${postFields} }`,
    {},
    ["posts"]
  );
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return fetchOrNull(
    `*[_type == "post" && slug.current == $slug][0] { ${postWithBodyFields} }`,
    { slug },
    ["posts"]
  );
}

export async function getPostsByCategory(
  categorySlug: string
): Promise<Post[]> {
  return fetchOrEmpty(
    `*[_type == "post" && category->slug.current == $categorySlug] | order(publishedAt desc) { ${postFields} }`,
    { categorySlug },
    ["posts"]
  );
}

export async function getFeaturedPosts(): Promise<Post[]> {
  return fetchOrEmpty(
    `*[_type == "post" && featured == true] | order(publishedAt desc)[0...3] { ${postFields} }`,
    {},
    ["posts"]
  );
}

export async function getRecentPosts(limit: number = 5): Promise<Post[]> {
  return fetchOrEmpty(
    `*[_type == "post"] | order(publishedAt desc)[0...$limit] { ${postFields} }`,
    { limit },
    ["posts"]
  );
}

export async function getAllCategories(): Promise<Category[]> {
  return fetchOrEmpty(
    `*[_type == "category"] | order(name asc) {
      _id, name, slug, icon, description,
      "postCount": count(*[_type == "post" && references(^._id)])
    }`,
    {},
    ["categories"]
  );
}

export async function getCategoryBySlug(
  slug: string
): Promise<Category | null> {
  return fetchOrNull(
    `*[_type == "category" && slug.current == $slug][0] {
      _id, name, slug, icon, description,
      "postCount": count(*[_type == "post" && references(^._id)])
    }`,
    { slug },
    ["categories"]
  );
}

export async function getAllGalleries(): Promise<Gallery[]> {
  return fetchOrEmpty(
    `*[_type == "gallery"] | order(date desc) {
      _id, title, slug, description, date, coverImage, location,
      "photos": photos[]{_key, image, caption}
    }`,
    {},
    ["galleries"]
  );
}

export async function getGalleryBySlug(
  slug: string
): Promise<Gallery | null> {
  return fetchOrNull(
    `*[_type == "gallery" && slug.current == $slug][0] {
      _id, title, slug, description, date, coverImage, location,
      "photos": photos[]{_key, image, caption}
    }`,
    { slug },
    ["galleries"]
  );
}

export async function getAllMapRoutes(): Promise<MapRoute[]> {
  return fetchOrEmpty(
    `*[_type == "mapRoute"] | order(_createdAt desc) {
      _id, title, slug, color,
      "stops": stops[]{
        _key, name, coordinates, day, description, thumbnail,
        "relatedPost": relatedPost->{_id, title, slug}
      }
    }`,
    {},
    ["mapRoutes"]
  );
}
