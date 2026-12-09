import { useState } from "react";
import { motion } from "framer-motion";
import { img } from "@/shared/assets";
import { YOUTUBE_ID } from "@/shared/config/media";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { YouTube } from "@/shared/ui/YouTube";
import { reviewItems } from "@/entities/review";
import { useModal } from "@/features/modal";

export const ReviewsPage = () => {
  const [openId, setOpenId] = useState<number | null>(null);
  const [count, setCount] = useState(6);
  const modal = useModal((s) => s.open);

  return (
    <Section title="Отзывы">
      <div className="grid items-start gap-4 md:grid-cols-3">
        {reviewItems.slice(0, count).map((r) => {
          const opened = openId === r.id;
          return (
            <motion.article key={r.id} layout className="overflow-hidden rounded-2xl border border-line bg-white">
              {opened ? (
                <img src={img.office} alt={r.author} className="aspect-video w-full object-cover" />
              ) : r.id === 0 ? (
                <YouTube id={YOUTUBE_ID} title={r.author} />
              ) : (
                <div className="grid aspect-video place-items-center bg-ink"><img src={img.logo} alt="" className="h-14 opacity-80" /></div>
              )}
              <div className="p-4">
                <h3 className="font-bold">{r.author}</h3>
                <p className={`mt-2 text-sm text-muted ${opened ? "" : "line-clamp-4"}`}>{r.text}</p>
                <button className="mt-3 text-sm font-semibold text-brand" onClick={() => setOpenId(opened ? null : r.id)}>
                  {opened ? "Свернуть" : "Подробнее"}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {count < reviewItems.length && <Button variant="ghost" onClick={() => setCount((c) => c + 3)}>Показать ещё</Button>}
        <Button onClick={() => modal("offer")}>Оставить отзыв</Button>
      </div>
    </Section>
  );
};
