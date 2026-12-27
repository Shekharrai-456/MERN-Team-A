import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";

const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
      '<rect width="400" height="500" fill="#f0e8de"/>' +
      '<path d="M160 175l40-24 40 24 44 24-20 44-24-10v112H160V233l-24 10-20-44z" ' +
      'fill="none" stroke="#b9a795" stroke-width="8" stroke-linejoin="round"/>' +
      "</svg>"
  );

function formatPrice(price) {
  const amount = Number(price);
  if (!Number.isFinite(amount) || amount < 0) return "Rs. 0";
  return `Rs. ${amount.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function ProductCard({ product = {}, className = "" }) {
  const {
    _id,
    id,
    name = "Untitled product",
    price = 0,
    images,
    image,
    averageRating,
    rating,
    reviewCount = 0,
  } = product;

  const productId = _id ?? id;
  const primaryImage = (Array.isArray(images) ? images[0] : images) || image;
  const ratingValue = Number(averageRating ?? rating);
  const hasRating = Number.isFinite(ratingValue) && ratingValue > 0;

  return (
    <Link
      href={productId ? `/products/${productId}` : "#"}
      className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-md border border-border bg-surface shadow-[0_8px_24px_rgba(54,39,28,0.06)] transition hover:border-[#8b5a3c] hover:shadow-[0_12px_28px_rgba(54,39,28,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${className}`}
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#f0e8de]">
        <Image
          src={primaryImage || FALLBACK_IMAGE}
          alt={name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 shadow-sm"
        >
          <Heart className="h-5 w-5 text-[#8b5a3c]" strokeWidth={1.8} />
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-sm leading-5 font-medium text-foreground sm:min-h-[3rem] sm:text-base sm:leading-6">
          {name}
        </h3>

        <div className="flex items-center gap-1 text-xs text-muted">
          <Star className="h-3.5 w-3.5 fill-[#c98a3a] text-[#c98a3a]" />
          <span>{hasRating ? ratingValue.toFixed(1) : "New"}</span>
          {hasRating && Number(reviewCount) > 0 && (
            <span>({Number(reviewCount)})</span>
          )}
        </div>

        <p className="mt-auto pt-1 text-base font-semibold text-[#8b5a3c]">
          {formatPrice(price)}
        </p>
      </div>
    </Link>
  );
}

export default ProductCard;
