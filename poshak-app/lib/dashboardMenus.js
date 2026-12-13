import {
  BarChart3,
  ClipboardList,
  IndianRupee,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingBag,
  Store,
  Tags,
  TicketPercent,
  Users,
} from "lucide-react";

export const sellerMenu = [
  { label: "Dashboard", href: "/seller/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/seller/products", icon: Package },
  { label: "Orders", href: "/seller/orders", icon: ShoppingBag },
  { label: "Earnings", href: "/seller/earnings", icon: IndianRupee },
];

export const adminMenu = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Sellers", href: "/admin/sellers", icon: Store },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: Tags },
  { label: "Orders", href: "/admin/orders", icon: ClipboardList },
  { label: "Coupons", href: "/admin/coupons", icon: TicketPercent },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];
