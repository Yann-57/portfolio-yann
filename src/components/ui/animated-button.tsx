"use client";

import type { ReactNode } from "react";

interface AnimatedButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary";
}

export default function AnimatedButton({
  children,
  onClick,
  className = "",
  variant = "primary",
}: AnimatedButtonProps) {
  const baseClasses =
    "px-10 py-4 rounded-md font-medium text-sm relative overflow-hidden group transition-all duration-300";
  const variantClasses =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:scale-[1.02] active:scale-[0.98]"
      : "border border-accent bg-transparent text-accent hover:bg-accent hover:text-white hover:scale-105 active:scale-[0.98]";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {variant === "primary" && (
        <div
          className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
          }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
