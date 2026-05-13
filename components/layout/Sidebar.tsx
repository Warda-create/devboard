"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/utils/cn";
import { APP_NAME } from "@/utils/constants";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";
import { X } from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/projects", label: "Projects" },
  { href: "/tasks", label: "Tasks" },
];

type SidebarProps = {
  sidebarOpen: boolean;
  setSidebarOpen: (value: boolean) => void;
};

export function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-60 bg-white border-r border-slate-200 flex flex-col transition-transform duration-300",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h1 className="font-bold text-blue-600 text-lg">
            {APP_NAME}
          </h1>

          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-slate-500 hover:text-slate-900 transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="p-3 space-y-1 flex-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-blue-50 text-blue-600 border-l-2 border-blue-600"
                    : "text-slate-600 hover:bg-blue-50"
                )}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Mobile logout only */}
          <button
            onClick={handleLogout}
            className="md:hidden w-full text-left px-3 py-2 rounded-lg text-sm text-red-500 hover:bg-red-50"
          >
            Logout
          </button>
        </nav>
      </aside>
    </>
  );
}