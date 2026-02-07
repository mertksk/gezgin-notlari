import Image from "next/image";
import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import { urlFor } from "@/lib/sanity/image";

interface PostContentProps {
  body: PortableTextBlock[];
}

const components = {
  types: {
    image: ({
      value,
    }: {
      value: { asset: { _ref: string }; alt?: string; caption?: string };
    }) => {
      return (
        <figure className="my-8">
          <Image
            src={urlFor(value as never).width(960).url()}
            alt={value.alt || ""}
            width={960}
            height={540}
            className="rounded-lg w-full"
          />
          {value.caption && (
            <figcaption className="text-center text-sm text-stone-500 mt-2">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="font-serif text-2xl font-bold mt-10 mb-4">{children}</h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="font-serif text-xl font-bold mt-8 mb-3">{children}</h3>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-terracotta pl-4 italic text-stone-600 my-6">
        {children}
      </blockquote>
    ),
  },
};

export default function PostContent({ body }: PostContentProps) {
  return (
    <div className="prose prose-stone prose-lg max-w-none">
      <PortableText value={body} components={components} />
    </div>
  );
}
