"use client";

import React from "react";
import { cn } from "@/utils/cn";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: "sm" | "md" | "lg" | "none";
};

const paddingStyles = {
  none: "",
  sm: "p-3",
  md: "p-5",
  lg: "p-6",
};

export function Card({
  children,
  className,
  hover = false,
  padding = "md",
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white transition-all",
        hover && "hover:shadow-md hover:border-slate-300 hover:scale-[1.01]",
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </div>
  );
}