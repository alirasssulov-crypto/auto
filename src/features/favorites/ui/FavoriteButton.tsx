import { motion } from "framer-motion";
import { useFavorites } from "../model/store";
import { cn } from "@/shared/lib/cn";

export const FavoriteButton = ({ id, className }: { id: string; className?: string }) => {
  const on = useFavorites((s) => s.ids.includes(id));
  const toggle = useFavorites((s) => s.toggle);

  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      aria-pressed={on}
      aria-label="В избранное"
      onClick={(e) => { e.preventDefault(); toggle(id); }}
      className={cn("grid h-8 w-8 place-items-center rounded-full bg-white/90 shadow", className)}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill={on ? "#d6191e" : "none"} stroke="#d6191e" strokeWidth="2">
        <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />
      </svg>
    </motion.button>
  );
};
