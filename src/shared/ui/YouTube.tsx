import { useState } from "react";
import { motion } from "framer-motion";

export const YouTube = ({ id, title = "Видео" }: { id: string; title?: string }) => {
  const [play, setPlay] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink">
      {play ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button onClick={() => setPlay(true)} aria-label={`Смотреть: ${title}`} className="group absolute inset-0">
          <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy"
            className="h-full w-full object-cover opacity-80 transition group-hover:opacity-100" />
          <motion.span whileHover={{ scale: 1.1 }}
            className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </motion.span>
        </button>
      )}
    </div>
  );
};
