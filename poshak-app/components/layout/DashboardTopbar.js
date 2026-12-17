"use client";

import { Bell, Menu } from "lucide-react";

export default function DashboardTopbar({ role, isMenuOpen, onMenuClick }) {
  const isSeller = role === "seller";
  const roleName = isSeller ? "Seller" : "Admin";
  const sidebarId = isSeller ? "seller-sidebar" : "admin-sidebar";

  return (
    <header className="sticky top-0 z-30 flex h-16 min-w-0 items-center justify-between gap-3 border-b border-[#D9C9BA] bg-[#F7F1EA] px-4 sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls={sidebarId}
          onClick={onMenuClick}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#3B2416] hover:bg-[#E3D2C0] lg:hidden"
        >
          <Menu size={20} />
        </button>
        <div className="hidden min-w-0 flex-1 sm:block sm:max-w-md">
          <input
            type="search"
            aria-label="Search"
            placeholder="Search orders, customers, products..."
            className="h-10 w-full rounded-md border border-[#D9C9BA] bg-white px-3 text-sm text-[#3B2416] outline-none placeholder:text-[#75675C] focus:border-[#7A4A2B]"
          />
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-md text-[#3B2416] hover:bg-[#E3D2C0]"
        >
          <Bell size={20} />
          <span
            aria-hidden="true"
            className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-600"
          />
        </button>
        <div className="flex items-center gap-2">
          <span
            role="img"
            aria-label={`${roleName} account`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#7A4A2B] text-sm font-semibold text-white"
          >
            {isSeller ? "S" : "A"}
          </span>
          <span className="hidden text-sm font-medium text-[#3B2416] sm:inline">
            {roleName}
          </span>
        </div>
      </div>
    </header>
  );
}
