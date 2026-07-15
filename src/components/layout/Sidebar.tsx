"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Home, 
  Briefcase, 
  Calendar, 
  FolderOpen, 
  Users, 
  Settings, 
  LogOut 
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: Home, label: "الرئيسية", href: "/" },
  { icon: Briefcase, label: "المشاريع", href: "/projects" },
  { icon: Calendar, label: "التقويم", href: "/calendar" },
  { icon: FolderOpen, label: "أوراق الشركة", href: "/documents" },
  { icon: Users, label: "المستخدمون", href: "/users" },
  { icon: Settings, label: "الإعدادات", href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-l border-gray-100 flex flex-col h-screen sticky top-0">
      <div className="p-8 pb-12 flex flex-col items-center border-b border-gray-50">
        <h1 className="text-3xl font-bold tracking-wider text-gray-900 mb-1">SOIL</h1>
        <p className="text-[10px] text-gray-400 tracking-widest font-medium">CONSTRUCTION • FITOUT</p>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-sm font-medium",
                isActive 
                  ? "bg-[#111827] text-white shadow-sm" 
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-gray-400")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <Link 
          href="/login" 
          className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>تسجيل خروج</span>
        </Link>
      </div>
    </aside>
  );
}
