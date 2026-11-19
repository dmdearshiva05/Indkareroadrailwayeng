"use client";

import React, { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  productName: string;
  images: {
    main: string;
    closeup: string;
    installed: string;
    packaging?: string;
  };
}

export default function ProductGallery({ productName, images }: ProductGalleryProps) {
  const imageList = [
    { type: "Main Profile", src: images.main, label: "Main Product View" },
    { type: "Close-up", src: images.closeup, label: "Optical / Material Close-up" },
    { type: "Installed", src: images.installed, label: "Highway Site Installation" },
    ...(images.packaging
      ? [{ type: "Packaging", src: images.packaging, label: "Export / Site Packaging" }]
      : []),
  ];

  const [activeImage, setActiveImage] = useState(imageList[0]);

  return (
    <div className="space-y-4">
      {/* Active Main View Frame */}
      <div className="relative h-[360px] sm:h-[480px] w-full rounded-2xl overflow-hidden bg-navy-950 border border-slate-200 shadow-md">
        {/* TODO: replace with real product photo */}
        <Image
          src={activeImage.src}
          alt={`${productName} - ${activeImage.label}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent pointer-events-none" />
        <span className="absolute bottom-3 left-3 px-3 py-1 rounded-md bg-navy-900/90 text-yellow-brand text-xs font-bold border border-navy-700 shadow-sm">
          {activeImage.label}
        </span>
      </div>

      {/* Thumbnails Row */}
      <div className="grid grid-cols-4 gap-3">
        {imageList.map((img, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setActiveImage(img)}
            className={`relative h-20 sm:h-24 rounded-lg overflow-hidden border-2 transition-all ${
              activeImage.src === img.src
                ? "border-yellow-brand ring-2 ring-yellow-brand/20 shadow-md"
                : "border-slate-200 opacity-70 hover:opacity-100 hover:border-slate-400"
            }`}
          >
            {/* TODO: replace with real product photo */}
            <Image
              src={img.src}
              alt={`${productName} thumbnail ${idx + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
