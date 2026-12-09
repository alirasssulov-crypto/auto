// src/widgets/reviews/ui/Reviews.tsx
import { motion } from "framer-motion";
import { img } from "@/shared/assets";
import { YOUTUBE_ID } from "@/shared/config/media";
import { Section } from "@/shared/ui/Section";
import { YouTube } from "@/shared/ui/YouTube";

const reviews = Array.from({ length: 3 }, (_, i) => ({
  id: i,
  author: "Сергей Васильев",
  text: "Купил автомобиль в ABC AUTO: быстро оформили кредит, цену сразу согласовали, документы подготовили в тот же день. Менеджер всё подробно объяснил.",
}));

export const Reviews = () => (
  <Section title="Отзывы">
    <div className="grid gap-4 md:grid-cols-3">
      {reviews.map((r) => (
        <motion.article
          key={r.id}
          whileHover={{ y: -4 }}
          className="overflow-hidden rounded-2xl border border-line bg-white"
        >
          {r.id === 0 ? (
            <YouTube id={YOUTUBE_ID} title={`Отзыв: ${r.author}`} />
          ) : (
            <div className="grid aspect-video place-items-center bg-ink">
              <img src={img.logo} alt="" className="h-14 opacity-80" />
            </div>
          )}
          <div className="p-4">
            <h3 className="font-bold">{r.author}</h3>
            <p className="mt-2 line-clamp-4 text-sm text-muted">{r.text}</p>
            <button className="mt-3 text-sm font-semibold text-brand">Подробнее</button>
          </div>
        </motion.article>
      ))}
    </div>
  </Section>
);
