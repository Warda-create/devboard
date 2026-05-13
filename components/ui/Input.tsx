// components/ui/Input.tsx

import {
  InputHTMLAttributes,
  forwardRef,
} from "react";

import { cn } from "@/utils/cn";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<
  HTMLInputElement,
  InputProps
>(
  (
    {
      label,
      error,
      hint,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId =
      id ||
      (label
        ? label
            .toLowerCase()
            .replace(/\s+/g, "-")
        : undefined);

    return (
      <div className="flex flex-col gap-2 w-full">

        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-semibold text-slate-800"
          >
            {label}
          </label>
        )}

        <div className="relative">

          <input
            id={inputId}
            ref={ref}
            className={cn(
              "w-full rounded-2xl border bg-white/70 backdrop-blur-md",
              "px-4 py-3 text-sm text-slate-900",
              "shadow-sm",
              "placeholder:text-slate-400",
              "outline-none transition-all duration-200",

              error
                ? "border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                : "border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 hover:border-slate-300",

              className
            )}
            {...props}
          />

          {/* glow */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-indigo-500/0 focus-within:from-blue-500/5 focus-within:to-indigo-500/5 pointer-events-none transition-all duration-300" />
        </div>

        {error && (
          <p className="text-xs text-red-600 font-medium">
            {error}
          </p>
        )}

        {hint && !error && (
          <p className="text-xs text-slate-500">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";