"use client";

import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function Button({
  children,
  variant = "primary",
  size = "lg",
  fullWidth = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseClasses =
    "relative inline-flex items-center justify-center font-bold transition-all duration-200 select-none cursor-pointer active:scale-95 disabled:opacity-50 disabled:pointer-events-none disabled:active:scale-100 focus:outline-none focus:ring-4 focus:ring-amber-500/25";

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm rounded-xl min-h-[38px]",
    md: "px-5 py-2.5 text-base rounded-2xl min-h-[46px]",
    lg: "px-6 py-3.5 text-lg rounded-2xl min-h-[52px]",
  }[size];

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 hover:brightness-105 active:brightness-95",
    secondary:
      "bg-[#150b28] text-pink-100 border border-pink-500/30 hover:bg-[#20103c] hover:border-pink-400/50",
    outline:
      "bg-transparent border-2 border-pink-500 text-pink-400 hover:bg-pink-950/20",
    ghost:
      "bg-transparent text-pink-200/80 hover:bg-pink-950/30 hover:text-white",
    danger:
      "bg-rose-600 text-white hover:bg-rose-500 shadow-md shadow-rose-500/20",
  }[variant];

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${widthClass} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center gap-2">
          <svg
            className="animate-spin -ml-1 mr-2 h-5 w-5 text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          Purring...
        </span>
      ) : (
        <span className="inline-flex items-center gap-2">
          {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
        </span>
      )}
    </button>
  );
}
