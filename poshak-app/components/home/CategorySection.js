
import Link from "next/link";

import {
  GiDress,
  GiSleevelessTop,
  GiTrousers,
  GiKimono,
  GiCloak,
  GiHandBag,
  GiLeatherBoot,
  GiEarrings,
} from "react-icons/gi";

const categories = [
  { name: "Dresses", icon: GiDress, slug: "dresses" },
  { name: "Tops", icon: GiSleevelessTop, slug: "tops" },
  { name: "Bottoms", icon: GiTrousers, slug: "bottoms" },
  { name: "Kurtas", icon: GiKimono, slug: "kurtas" },
  { name: "Outerwear", icon: GiCloak, slug: "outerwear" },
  { name: "Bags", icon: GiHandBag, slug: "bags" },
  { name: "Footwear", icon: GiLeatherBoot, slug: "footwear" },
  { name: "Accessories", icon: GiEarrings, slug: "accessories" },
];

export default function CategorySection() {
  return (
    <section className="px-4 py-5 sm:px-6 lg:px-10">

      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-[#30251E]">
          Shop by Category
        </h2>

        <Link
          href="/products"
          className="text-xs font-medium text-[#80502D] hover:underline"
        >
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-4 gap-x-3 gap-y-4 sm:grid-cols-8">

        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              key={category.slug}
              href={`/products?category=${category.slug}`}
              className="group flex flex-col items-center gap-2"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-md bg-[#F5F1EA] transition-colors duration-300 group-hover:bg-[#EADBC9] sm:h-[72px] sm:w-[72px]">

                <Icon
                  size={30}
                  className="text-[#80502D]"
                />

              </div>

              <span className="text-center text-xs font-medium text-[#30251E]">
                {category.name}
              </span>
            </Link>
          );
        })}

      </div>
    </section>
  );
}
