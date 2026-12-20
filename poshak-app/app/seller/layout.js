"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import DashboardTopbar from "../../components/layout/DashboardTopbar";
import SellerSidebar from "../../components/layout/SellerSidebar";

// TODO: role guard using AuthContext (context/AuthContext.js) once login is ready
export default function SellerLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  if (pathname.startsWith("/seller/register")) {
    return children;
  }

  const closeSidebar = () => setIsOpen(false);

  return (
    <div className="min-h-screen bg-[#F7F1EA]">
      <SellerSidebar isOpen={isOpen} onClose={closeSidebar} />
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}
      <div className="min-h-screen lg:pl-64">
        <DashboardTopbar
          role="seller"
          isMenuOpen={isOpen}
          onMenuClick={() => setIsOpen(true)}
        />
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
