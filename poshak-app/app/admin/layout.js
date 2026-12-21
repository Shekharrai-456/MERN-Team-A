"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import DashboardTopbar from "../../components/layout/DashboardTopbar";
import AdminSidebar from "../../components/layout/AdminSidebar";

export default function AdminLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { user, loading } = useAuth();
  const closeSidebar = () => setIsOpen(false);

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      router.replace("/login");
    }
  }, [loading, router, user]);

  if (!loading && (!user || user.role !== "admin")) return null;

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[#F7F1EA]">
      <AdminSidebar isOpen={isOpen} onClose={closeSidebar} />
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
          role="admin"
          isMenuOpen={isOpen}
          onMenuClick={() => setIsOpen(true)}
        />
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
