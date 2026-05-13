"use client";

import { create } from "zustand";

type ToastType = "success" | "error" | "info";

type Toast = {
  message: string;
  type: ToastType;
};

type ToastStore = {
  toast: Toast | null;
  showToast: (toast: Toast) => void;
  clearToast: () => void;
};

export const useToastStore = create<ToastStore>((set) => ({
  toast: null,

  showToast: (toast) => set({ toast }),

  clearToast: () => set({ toast: null }),
}));