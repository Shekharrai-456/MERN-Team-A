
"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";
import { useState } from "react";

export default function ProductCard({
  id,
  name,
  price,
  imageUrls,
  rating,
  reviewCount,
}) {
  const [favorite, setFavorite] = useState(false);

  return (
    <div className="min-w-0">
      {}
      <div className="relative aspect-square overflow-hidden rounded-md bg-[#F3E9DC]">

        {imageUrls?.[0] && (
          <Image
            src={imageUrls[0]}
            alt={name}
            fill
            sizes="(max-width: 640px) 50vw, 20vw"
            className="object-cover transition-transform duration-300 hover:scale-105"
          />
        )}

        {}
        <button
          type="button"
          onClick={() => setFavorite(!favorite)}
          className="absolute right-2 top-2 z-10 rounded-full bg-white/90 p-1.5"
          aria-label="Add to wishlist"
        >
          <Heart
            size={16}
            className={
              favorite
                ? "fill-red-500 text-red-500"
                : "text-[#55483E]"
            }
          />
        </button>
      </div>

      {}
      <div className="pt-2">
        <Link href={`/products/${id}`}>
          <h3 className="truncate text-xs font-medium text-[#30251E] sm:text-sm">
            {name}
          </h3>
        </Link>

        <div className="mt-1 flex items-center justify-between gap-1">
          <p className="whitespace-nowrap text-xs font-medium text-[#30251E]">
            Rs. {Number(price).toLocaleString("en-IN")}
          </p>

          <div className="flex items-center gap-1 whitespace-nowrap text-[10px] text-[#80612F]">
            <Star size={11} className="fill-[#D9A441] text-[#D9A441]" />
            <span>{rating}</span>
            <span className="text-gray-500">
              ({reviewCount})
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
