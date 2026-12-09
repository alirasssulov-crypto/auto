import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/shared/lib/cn";

type Props = InputHTMLAttributes<HTMLInputElement> & { error?: string };

export const Input = forwardRef<HTMLInputElement, Props>(
  ({ error, className, ...p }, ref) => (
    <label className="block w-full">
      <input
        ref={ref}
        {...p}
        className={cn(
          "h-12 w-full rounded-lg border bg-white px-4 text-base outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20",
          error ? "border-brand" : "border-line",
          className,
        )}
      />
      {error && <span className="mt-1 block text-xs text-brand">{error}</span>}
    </label>
  ),
);
Input.displayName = "Input";
