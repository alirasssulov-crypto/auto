import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/shared/lib/cn";

type Props = HTMLMotionProps<"button"> & {
  variant?: "primary" | "dark" | "ghost";
};

export const Button = ({ variant = "primary", className, ...p }: Props) => (
  <motion.button
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.95 }}
    transition={{ type: "spring", stiffness: 420, damping: 18 }}
    {...p}
    className={cn(
      "inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold shadow-sm transition-colors disabled:pointer-events-none disabled:opacity-50",
      variant === "primary" && "bg-brand text-white hover:bg-brand-dark",
      variant === "dark" && "bg-ink text-white hover:bg-black",
      variant === "ghost" && "border border-line bg-white text-ink hover:border-brand hover:text-brand",
      className,
    )}
  />
);
