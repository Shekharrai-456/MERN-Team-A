
import Link from "next/link";
import ProductCard from "../../app/products/_components/ProductCard";

const products = [
  {
  id: 1,
  name: "Cotton Kurta",
  price: 1999,
  rating: 4.6,
  reviewCount: 128,
  imageUrls: ["/images/cottonkurta.jpg"],
},
  {
  id: 1,
  name: "Floral Maxi Dress",
  price: 1999,
  rating: 4.6,
  reviewCount: 128,
  imageUrls: ["/images/floralmaxi.jpg"],
},
  {
  id: 1,
  name: "Linen Top",
  price: 1999,
  rating: 4.6,
  reviewCount: 128,
  imageUrls: ["/images/linenTop.jpg"],
},
{
  id: 1,
  name: "Oversize Shirt",
  price: 1999,
  rating: 4.6,
  reviewCount: 128,
  imageUrls: ["/images/oversizedShirt.jpg"],
},
{
  id: 1,
  name: "TanShoulder Bag",
  price: 1999,
  rating: 4.6,
  reviewCount: 128,
  imageUrls: ["/images/TanShoulderbag.jpg"],
},
]

export default function TrendingSection() {
  return (
    <section className="px-4 pb-8 sm:px-6 lg:px-10">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#30251E]">
          Trending Now
        </h2>

        <Link href="/products" className="text-xs text-[#80502D]">
          View All →
        </Link>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[48%] flex-none sm:w-[31%] lg:w-[19%]"
          >
            <ProductCard {...product} />
          </div>
        ))}
      </div>
    </section>
  );
}
