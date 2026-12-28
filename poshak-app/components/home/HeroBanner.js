
import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="px-4 pt-5 sm:px-6 lg:px-10">
      <div
        className="relative flex min-h-[350px] items-center overflow-hidden rounded-xl bg-cover bg-center sm:min-h-[400px]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1800&q=95')",
        }}
      >
        <div className="absolute inset-0 bg-[#EDE1D2]/30" />

        <div className="relative z-10 max-w-lg px-6 py-10 sm:px-12">
          <h1 className="text-3xl font-bold leading-tight text-[#30251E] sm:text-5xl">
            Effortless Style,
            <br />
            Every Day
          </h1>

          <p className="mt-4 text-sm text-[#30251E]">
            Discover looks that fit your life and your style.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-block rounded-md bg-[#80502D] px-7 py-3 text-sm text-white hover:bg-[#633b20]"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
