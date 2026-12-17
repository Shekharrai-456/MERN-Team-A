"use client";

import { sellerMenu } from "../../lib/dashboardMenus";
import { X } from "lucide-react";
import SidebarLink from "./SidebarLink";

export default function SellerSidebar({ isOpen, onClose }) {
  return (
    <aside
      id="seller-sidebar"
      className={`fixed inset-y-0 left-0 z-50 w-64 border-r border-[#D9C9BA] bg-[#EFE3D6] transition-transform duration-300 ease-in-out lg:translate-x-0 ${
        isOpen
          ? "visible translate-x-0"
          : "invisible -translate-x-full lg:visible lg:translate-x-0"
      }`}
    >
      <div className="flex items-start justify-between border-b border-[#D9C9BA] px-6 py-5">
        <div>
          <p className="text-xl font-bold text-[#7A4A2B]">Poshak</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#3B2416]">
            Seller Panel
          </p>
        </div>
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#3B2416] hover:bg-[#E3D2C0] lg:hidden"
        >
          <X size={20} />
        </button>
      </div>
      <nav aria-label="Seller navigation" className="grid gap-1 p-4">
        {sellerMenu.map(({ label, href, icon: Icon }) => (
          <SidebarLink
            key={href}
            href={href}
            label={label}
            Icon={Icon}
            onClick={onClose}
          />
        ))}
      </nav>
    </aside>
  );
}
