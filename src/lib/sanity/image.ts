import imageUrlBuilder from "@sanity/image-url";
import type { SanityImage } from "@/types";
import { client } from "./client";

const builder = client ? imageUrlBuilder(client) : null;

export function urlFor(source: SanityImage) {
  if (!builder) {
    // Return a minimal object that responds to chained calls
    const placeholder = {
      width: () => placeholder,
      height: () => placeholder,
      url: () => "/placeholder.jpg",
    };
    return placeholder;
  }
  return builder.image(source);
}
