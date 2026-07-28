import React from "react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { db } from "@/lib/db";
import {
  LayoutDashboard,
  User,
  ShoppingBag,
  History,
  CreditCard,
  MessageSquare,
  Bell,
  BarChart3,
  Settings,
  ShieldAlert,
  Building,
  CheckSquare,
  FileText,
  LogOut,
  Leaf,
  Globe,
} from "lucide-react";
import { DashboardNavbar } from "@/components/DashboardNavbar";

interface LinkItem {
  name: string;
  href: string;
  icon: React.ReactNode;
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/auth/login?error=SignInRequired");
  }

  const role = session.user.role;

  // Fetch unread notifications count
  const unreadNotifications = await db.notification.count({
    where: { userId: session.user.id, isRead: false },
  });

  // Fetch unread messages count
  const unreadMessages = await db.message.count({
    where: { receiverId: session.user.id, isRead: false },
  });

  const getSidebarLinks = (): LinkItem[] => {
    switch (role) {
      case "FARMER":
        return [
          { name: "Overview", href: "/dashboard/farmer", icon: <LayoutDashboard className="h-5 w-5" /> },
          { name: "Export Readiness", href: "/dashboard/farmer/export-readiness", icon: <Globe className="h-5 w-5" /> },
          { name: "Farm Profile", href: "/dashboard/farmer/profile", icon: <Building className="h-5 w-5" /> },
          { name: "Manage Products", href: "/dashboard/farmer/products", icon: <ShoppingBag className="h-5 w-5" /> },
          { name: "Orders", href: "/dashboard/farmer/orders", icon: <History className="h-5 w-5" /> },
          { name: "Payments", href: "/dashboard/farmer/payments", icon: <CreditCard className="h-5 w-5" /> },
          { name: "Messages", href: "/dashboard/farmer/messages", icon: <MessageSquare className="h-5 w-5" /> },
          { name: "Analytics", href: "/dashboard/farmer/analytics", icon: <BarChart3 className="h-5 w-5" /> },
          { name: "Notifications", href: "/dashboard/farmer/notifications", icon: <Bell className="h-5 w-5" /> },
          { name: "Settings", href: "/dashboard/farmer/settings", icon: <Settings className="h-5 w-5" /> },
        ];
      case "COMPANY_BUYER":
        return [
          { name: "Overview", href: "/dashboard/company", icon: <LayoutDashboard className="h-5 w-5" /> },
          { name: "Company Profile", href: "/dashboard/company/profile", icon: <User className="h-5 w-5" /> },
          { name: "Verification Center", href: "/dashboard/company/verification", icon: <ShieldAlert className="h-5 w-5" /> },
          { name: "Procure Crops", href: "/marketplace", icon: <Globe className="h-5 w-5" /> },
          { name: "Wishlist", href: "/dashboard/company/wishlist", icon: <CheckSquare className="h-5 w-5" /> },
          { name: "Purchase History", href: "/dashboard/company/purchases", icon: <History className="h-5 w-5" /> },
          { name: "Messages", href: "/dashboard/company/messages", icon: <MessageSquare className="h-5 w-5" /> },
          { name: "Analytics", href: "/dashboard/company/analytics", icon: <BarChart3 className="h-5 w-5" /> },
          { name: "Settings", href: "/dashboard/company/settings", icon: <Settings className="h-5 w-5" /> },
        ];
      case "ADMIN":
        return [
          { name: "Overview", href: "/dashboard/admin", icon: <LayoutDashboard className="h-5 w-5" /> },
          { name: "User Management", href: "/dashboard/admin/users", icon: <User className="h-5 w-5" /> },
          { name: "Company Verification", href: "/dashboard/admin/verification", icon: <ShieldAlert className="h-5 w-5" /> },
          { name: "Order Tracking", href: "/dashboard/admin/orders", icon: <History className="h-5 w-5" /> },
          { name: "Payments Audit", href: "/dashboard/admin/payments", icon: <CreditCard className="h-5 w-5" /> },
          { name: "Platform Analytics", href: "/dashboard/admin/analytics", icon: <BarChart3 className="h-5 w-5" /> },
          { name: "Audit Logs", href: "/dashboard/admin/audit-logs", icon: <FileText className="h-5 w-5" /> },
          { name: "Export Reports", href: "/dashboard/admin/reports", icon: <FileText className="h-5 w-5" /> },
          { name: "Platform Settings", href: "/dashboard/admin/settings", icon: <Settings className="h-5 w-5" /> },
        ];
      default:
        return [];
    }
  };

  const links = getSidebarLinks();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
        <div className="h-20 flex items-center gap-2 px-6 border-b border-slate-100 dark:border-slate-800/80">
          <div className="bg-emerald-600 p-2 rounded-xl text-white">
            <Leaf className="h-5 w-5" />
          </div>
          <span className="font-display font-bold text-slate-900 dark:text-white">
            AgriBridge <span className="text-emerald-600">Portal</span>
          </span>
        </div>

        <nav className="flex-grow py-6 px-4 space-y-1 overflow-y-auto">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center gap-3 px-3 py-3.5 text-sm font-semibold rounded-xl text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-950 transition-all"
            >
              {link.icon}
              <span>{link.name}</span>
              {link.name === "Notifications" && unreadNotifications > 0 && (
                <span className="ml-auto bg-emerald-500 text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
                  {unreadNotifications}
                </span>
              )}
              {link.name === "Messages" && unreadMessages > 0 && (
                <span className="ml-auto bg-emerald-500 text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
                  {unreadMessages}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800">
            <div className="h-10 w-10 bg-emerald-600 rounded-lg text-white font-black flex items-center justify-center text-sm uppercase">
              {session.user.name?.slice(0, 2) || "US"}
            </div>
            <div className="min-w-0 flex-grow">
              <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {session.user.name}
              </p>
              <p className="text-[10px] font-semibold text-slate-400 truncate uppercase tracking-wider">
                {role.replace("_", " ")}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-w-0">
        <DashboardNavbar
          userName={session.user.name || "User"}
          userRole={role}
          unreadNotifications={unreadNotifications}
          links={links}
        />
        <main className="flex-grow p-6 md:p-8 overflow-y-auto bg-slate-50 dark:bg-slate-950">
          {children}
        </main>
      </div>
    </div>
  );
}
