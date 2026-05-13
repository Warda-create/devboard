"use client";

import { useEffect } from "react";
import { useToastStore } from "@/store/toastStore";

export default function Toast() {
  const { toast, clearToast } = useToastStore();

  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      clearToast();
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div className="fixed top-5 right-5 z-[9999]">
      <div
        className={`px-4 py-3 rounded-xl text-white shadow-lg
        ${
          toast.type === "success"
            ? "bg-green-500"
            : toast.type === "error"
            ? "bg-red-500"
            : "bg-blue-500"
        }`}
      >
        {toast.message}
      </div>
    </div>
  );
}