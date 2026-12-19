"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardTopbar from "../../components/layout/DashboardTopbar";
import SellerSidebar from "../../components/layout/SellerSidebar";

export default function SellerLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (
      !pathname.startsWith("/seller/register") &&
      !loading &&
      (!user || user.role !== "seller")
    ) {
      router.replace("/login");
    }
  }, [loading, pathname, router, user]);

  if (pathname.startsWith("/seller/register")) {
    return children;
  }

  if (!loading && (!user || user.role !== "seller")) return null;

  if (loading) return null;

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
