"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SidebarLink({ href, label, Icon, onClick }) {
  const pathname = usePathname();
  const isActive = pathname.startsWith(href);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
        isActive
          ? "bg-[#7A4A2B] text-white"
          : "text-[#3B2416] hover:bg-[#E3D2C0]"
      }`}
    >
      <Icon size={18} />
      <span>{label}</span>
    </Link>
  );
}
