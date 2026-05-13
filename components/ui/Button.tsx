// components/ui/Button.tsx

import { ButtonHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

type Variant =
  | "primary"
  | "secondary"
  | "danger"
  | "ghost";

type Size = "sm" | "md" | "lg";

interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<
  Variant,
  string
> = {
  primary:
    "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30",

  secondary:
    "bg-white/80 backdrop-blur-md text-slate-900 border border-slate-200 hover:bg-white",

  danger:
    "bg-red-50 text-red-600 border border-red-200 hover:bg-red-100",

  ghost:
    "text-slate-500 hover:text-slate-900 hover:bg-blue-50",
};

const SIZE_CLASSES: Record<
  Size,
  string
> = {
  sm: "px-3 py-2 text-xs rounded-xl",
  md: "px-5 py-2.5 text-sm rounded-2xl",
  lg: "px-6 py-3.5 text-base rounded-2xl",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "relative inline-flex items-center justify-center gap-2 overflow-hidden",
        "font-semibold transition-all duration-300",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "active:scale-[0.98]",
        "hover:-translate-y-[1px]",

        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],

        fullWidth && "w-full",

        className
      )}
      disabled={disabled || loading}
      {...props}
    >

      {/* glow */}
      <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />

      {loading && (
        <svg
          className="animate-spin h-4 w-4 relative z-10"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
            className="opacity-25"
          />

          <path
            fill="currentColor"
            className="opacity-75"
            d="M4 12a8 8 0 018-8v8H4z"
          />
        </svg>
      )}

      <span
        className={cn(
          "relative z-10",
          loading && "opacity-70"
        )}
      >
        {children}
      </span>
    </button>
  );
}