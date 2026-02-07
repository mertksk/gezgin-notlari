import type { PortableTextBlock } from "@portabletext/types";

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  caption?: string;
}

export interface Author {
  _id: string;
  name: string;
  bio?: string;
  image?: SanityImage;
  twitter?: string;
  instagram?: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: { current: string };
  icon?: string;
  description?: string;
  postCount?: number;
}

export interface Post {
  _id: string;
  title: string;
  slug: { current: string };
  body: PortableTextBlock[];
  excerpt?: string;
  coverImage?: SanityImage;
  category?: Category;
  publishedAt: string;
  tags?: string[];
  featured?: boolean;
  location?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  author?: Author;
}

export interface GalleryPhoto {
  _key: string;
  image: SanityImage;
  caption?: string;
}

export interface Gallery {
  _id: string;
  title: string;
  slug: { current: string };
  description?: string;
  date: string;
  coverImage?: SanityImage;
  location?: string;
  photos: GalleryPhoto[];
}

export interface MapStop {
  _key: string;
  name: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  day?: number;
  description?: string;
  relatedPost?: {
    _ref: string;
    title?: string;
    slug?: { current: string };
  };
  thumbnail?: SanityImage;
}

export interface MapRoute {
  _id: string;
  title: string;
  slug: { current: string };
  color?: string;
  stops: MapStop[];
}
