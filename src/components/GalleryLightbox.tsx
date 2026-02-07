"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface Photo {
  src: string;
  width: number;
  height: number;
  caption?: string;
}

interface GalleryLightboxProps {
  photos: Photo[];
}

export default function GalleryLightbox({ photos }: GalleryLightboxProps) {
  const [index, setIndex] = useState(-1);

  return (
    <>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
        {photos.map((photo, i) => (
          <div
            key={i}
            className="break-inside-avoid cursor-pointer group"
            onClick={() => setIndex(i)}
          >
            <div className="rounded-lg overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.caption || ""}
                width={photo.width}
                height={photo.height}
                className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            {photo.caption && (
              <p className="text-sm text-stone-500 mt-1.5 px-1">
                {photo.caption}
              </p>
            )}
          </div>
        ))}
      </div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        slides={photos.map((p) => ({ src: p.src }))}
      />
    </>
  );
}
