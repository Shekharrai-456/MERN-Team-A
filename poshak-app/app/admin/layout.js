"use client";

import { useState } from "react";
import DashboardTopbar from "../../components/layout/DashboardTopbar";
import AdminSidebar from "../../components/layout/AdminSidebar";

// TODO: role guard using AuthContext (context/AuthContext.js) once login is ready
export default function AdminLayout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const closeSidebar = () => setIsOpen(false);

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
