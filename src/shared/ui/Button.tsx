import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "dark" | "ghost";
};

export const Button = ({ variant = "primary", className, ...p }: Props) => (
  <button
    {...p}
    className={cn(
      "inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold transition active:scale-[.97] disabled:opacity-50",
      variant === "primary" && "bg-brand text-white hover:bg-brand-dark",
      variant === "dark" && "bg-ink text-white hover:bg-black",
      variant === "ghost" && "border border-line bg-white text-ink hover:border-brand hover:text-brand",
      className,
    )}
  />
);
