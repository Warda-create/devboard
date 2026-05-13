"use client";

import { Menu } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export function Topbar({
  title,
  setSidebarOpen,
}: any) {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <header className="fixed top-0 left-0 md:left-60 right-0 h-16 bg-white border-b border-slate-200 z-30">
      
      <div className="h-full px-4 md:px-6 flex items-center justify-between">

        {/* Left */}
        <div className="flex items-center gap-3">

          {/* Mobile menu */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden text-slate-600 hover:text-slate-900 transition-colors"
          >
            <Menu />
          </button>

          <h1 className="text-lg font-semibold text-slate-900">
            {title}
          </h1>

        </div>

        {/* Right */}
        <div className="flex items-center gap-4">

          {/* User info */}
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-slate-900">
              {user?.name}
            </p>
            <p className="text-xs text-slate-500">
              {user?.email}
            </p>
          </div>

          {/* Avatar */}
          <div className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm">
            {user?.name?.charAt(0) || "U"}
          </div>

          {/* Logout (desktop only) */}
          <div className="hidden md:block">
            <Button
              size="sm"
              variant="secondary"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>

        </div>

      </div>
    </header>
  );
}