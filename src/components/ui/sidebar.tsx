"use client";

import type { Route } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useAuthorization } from "@/hooks/use-authorization";
import { useUiStore } from "@/hooks/use-ui-store";
import { useUser } from "@/hooks/use-user";
import type { Permission } from "@/lib/auth/authorization";
import { cn } from "@/lib/utils/cn";

type SidebarNavItem = {
  href: Route;
  label: string;
  permission?: Permission;
};

const navItems: ReadonlyArray<SidebarNavItem> = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/admin", label: "Admin", permission: "accessAdmin" },
];

export function Sidebar() {
  const pathname = usePathname();
  const sidebarOpen = useUiStore((state) => state.sidebarOpen);
  const { data: currentUser } = useUser();
  const { can } = useAuthorization(currentUser?.role);

  const visibleNavItems = navItems.filter((item) => {
    if (!item.permission) {
      return true;
    }

    return can(item.permission);
  });

  return (
    <aside
      className={cn(
        "sticky top-0 h-screen border-r bg-card p-4 transition-all duration-200",
        sidebarOpen ? "w-64" : "w-[76px]",
      )}
      aria-label="Main sidebar"
    >
      <div className={cn("mb-6 text-lg font-semibold", !sidebarOpen && "text-center text-sm")}>
        {sidebarOpen ? "Boilerplate" : "NX"}
      </div>
      <nav className="space-y-1">
        {visibleNavItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center rounded-md px-3 py-2 text-sm transition-colors",
              pathname === item.href
                ? "bg-blue-600 text-white"
                : "text-foreground/80 hover:bg-muted hover:text-foreground",
              !sidebarOpen && "justify-center px-2",
            )}
            aria-current={pathname === item.href ? "page" : undefined}
          >
            <span className={cn(!sidebarOpen && "sr-only")}>{item.label}</span>
            {!sidebarOpen ? <span aria-hidden>{item.label[0]}</span> : null}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
