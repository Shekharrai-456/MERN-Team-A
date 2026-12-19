"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { apiRequest } from "../../services/api";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout, loading } = useAuth();

  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/shop?search=${encodeURIComponent(q)}` : "/shop");
    setMobileOpen(false);
  };

  const handleLogout = () => {
    apiRequest("/auth/logout", { method: "POST" }).catch(() => {});
    logout();
    setMenuOpen(false);
    setMobileOpen(false);
    router.push("/login");
  };

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E8DFD5] bg-[#FAF7F2]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Left: Logo + Nav Links */}
        <div className="flex items-center gap-6 lg:gap-8">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <svg
              className="h-7 w-7 text-[#6F4E37]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 6a2 2 0 1 0-2-2" />
              <path d="M12 6v2l8.5 5.5A1.5 1.5 0 0 1 19.7 16H4.3a1.5 1.5 0 0 1-.8-2.5L12 8Z" />
            </svg>
            <span className="text-xl font-bold tracking-tight text-[#3E2723]">
              Poshak
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-[#4A3525] md:flex">
            <Link
              href="/"
              className={`pb-0.5 transition hover:text-[#6F4E37] ${
                pathname === "/"
                  ? "border-b-2 border-[#6F4E37] text-[#3E2723]"
                  : ""
              }`}
            >
              Home
            </Link>
            <Link
              href="/shop"
              className={`pb-0.5 transition hover:text-[#6F4E37] ${
                pathname === "/shop"
                  ? "border-b-2 border-[#6F4E37] text-[#3E2723]"
                  : ""
              }`}
            >
              Categories
            </Link>
          </nav>
        </div>

        {/* Middle: Search Box */}
        <form
          onSubmit={handleSearch}
          className="hidden max-w-md flex-1 items-center rounded-full border border-[#E2D6C8] bg-white px-4 py-1.5 shadow-sm focus-within:border-[#6F4E37] sm:flex"
        >
          <svg
            className="mr-2 h-4 w-4 text-[#8C735B]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0Z"
            />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for clothes, brands, etc..."
            className="w-full bg-transparent text-sm text-[#3E2723] placeholder-[#9E8B76] focus:outline-none"
          />
        </form>

        {/* Right: Wishlist, Cart, Login / Profile Menu */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="rounded-full p-2 text-[#4A3525] transition hover:bg-[#EDE4D8]"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
              />
            </svg>
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="rounded-full p-2 text-[#4A3525] transition hover:bg-[#EDE4D8]"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z"
              />
            </svg>
          </Link>

          {!loading && user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 text-sm font-medium text-[#3E2723] transition hover:bg-[#EDE4D8]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6F4E37] text-xs font-semibold text-white">
                  {userInitial}
                </span>
                <span className="hidden max-w-[100px] truncate sm:inline">
                  {user.name}
                </span>
                <svg
                  className="h-4 w-4 text-[#6F4E37]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-[#E8DFD5] bg-white py-2 shadow-lg">
                  <div className="mb-1 border-b border-[#F3ECE4] px-4 pb-2">
                    <p className="truncate text-sm font-semibold text-[#3E2723]">
                      {user.name}
                    </p>
                    <p className="truncate text-xs text-[#8C735B]">{user.email}</p>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 text-sm text-[#4A3525] hover:bg-[#FAF7F2]"
                  >
                    My Profile
                  </Link>
                  <Link
                    href="/orders"
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-2 text-sm text-[#4A3525] hover:bg-[#FAF7F2]"
                  >
                    My Orders
                  </Link>
                  {user?.role === "seller" && (
                    <Link
                      href="/seller/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-[#4A3525] hover:bg-[#FAF7F2]"
                    >
                      Seller Dashboard
                    </Link>
                  )}
                  {user?.role === "admin" && (
                    <Link
                      href="/admin/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-[#4A3525] hover:bg-[#FAF7F2]"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left text-sm font-medium text-red-700 hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-[#6F4E37] px-4 py-1.5 text-sm font-medium text-white transition hover:bg-[#5A3E2B]"
            >
              Login
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg p-2 text-[#4A3525] hover:bg-[#EDE4D8] md:hidden"
            aria-label="Toggle Menu"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E8DFD5] bg-[#FAF7F2] px-4 py-3 md:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-3 flex items-center rounded-full border border-[#E2D6C8] bg-white px-3 py-1.5 sm:hidden"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for clothes, brands..."
              className="w-full bg-transparent text-sm text-[#3E2723] focus:outline-none"
            />
          </form>
          <div className="flex flex-col gap-2 text-sm font-medium text-[#4A3525]">
            <Link href="/" onClick={() => setMobileOpen(false)} className="py-1">
              Home
            </Link>
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="py-1"
            >
              Categories
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}