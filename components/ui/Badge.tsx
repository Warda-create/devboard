"use client";

import React from "react";
import { cn } from "@/utils/cn";

type BadgeVariant =
  | "default"
  | "active"
  | "paused"
  | "completed"
  | "archived"
  | "todo"
  | "in-progress"
  | "done"
  | "low"
  | "medium"
  | "high";

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-blue-50 text-blue-700 border border-blue-100",

  active: "bg-blue-50 text-blue-700 border border-blue-100",
  paused: "bg-amber-50 text-amber-700 border border-amber-200",
  completed: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  archived: "bg-blue-50 text-blue-700 border border-blue-100",

  todo: "bg-blue-50 text-blue-700 border border-blue-100",
  "in-progress": "bg-blue-50 text-blue-700 border border-blue-100",
  done: "bg-emerald-50 text-emerald-700 border border-emerald-200",

  low: "bg-blue-50 text-blue-700 border border-blue-100",
  medium: "bg-amber-50 text-amber-700 border border-amber-200",
  high: "bg-red-50 text-red-700 border border-red-200",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium transition-all",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}