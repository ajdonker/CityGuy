import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "danger";
  fullWidth?: boolean;
}

const variants = {
  primary: "border border-transparent bg-primary text-white hover:bg-primary-hover",
  secondary: "border border-transparent bg-primary-soft text-primary hover:bg-primary-selected",
  outline: "border border-border bg-surface text-primary hover:bg-primary-soft",
  danger: "border border-transparent bg-danger text-white hover:bg-red-800",
};

export default function Button({
  children,
  variant = "primary",
  fullWidth = false,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        inline-flex
        min-h-12
        items-center
        justify-center
        gap-2
        rounded-lg
        px-4
        py-3
        text-sm
        font-medium
        transition-colors
        disabled:cursor-not-allowed
        disabled:opacity-60
        ${variants[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
