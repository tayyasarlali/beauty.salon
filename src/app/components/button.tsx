"use client";

import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
};

export default function Button({ children, variant = "primary", onClick }: ButtonProps) {
  const baseClasses = "px-6 py-3 rounded-xl font-medium transition-all shadow-glow";
  const variants = {
    primary: "bg-primary text-white hover:bg-pink-700",
    secondary: "bg-secondary text-white hover:bg-purple-700",
  };

  return (
    <button onClick={onClick} className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </button>
  );
}
