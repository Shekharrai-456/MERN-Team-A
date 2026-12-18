import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-[#E8DFD5] bg-[#3E2723] text-[#FAF7F2]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Poshak</h2>
          <p className="mt-2 text-sm text-[#D7C4B5]">
            Discover effortless style every day. Buy clothing from trusted
            independent sellers across Nepal.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Shop
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[#D7C4B5]">
            <li>
              <Link href="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-white">
                Categories
              </Link>
            </li>
            <li>
              <Link href="/wishlist" className="hover:text-white">
                Wishlist
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Account
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[#D7C4B5]">
            <li>
              <Link href="/login" className="hover:text-white">
                Login
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-white">
                Sign Up
              </Link>
            </li>
            <li>
              <Link href="/orders" className="hover:text-white">
                Order Tracking
              </Link>
            </li>
            <li>
              <Link href="/seller/register" className="hover:text-white">
                Become a Seller
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Payments
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[#D7C4B5]">
            <li>eSewa (Test)</li>
            <li>Khalti (Test)</li>
            <li>Cash On Delivery</li>
            <li className="text-[#A89382]">Fonepay (Coming soon)</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#5A3E2B] py-4 text-center text-xs text-[#D7C4B5]">
        © {new Date().getFullYear()} Poshak. All rights reserved.
      </div>
    </footer>
  );
}