import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "@/shared/assets";
import { cn } from "@/shared/lib/cn";

const tabs = {
  Экстерьер: [img.camry, img.twoCamry, img.whiteCamry],
  Интерьер: [img.interCorolla], // замени на фото салона Camry, когда будет
} as const;

type Tab = keyof typeof tabs;

export const Gallery = () => {
  const [tab, setTab] = useState<Tab>("Экстерьер");
  const [idx, setIdx] = useState(0);
  const list = tabs[tab];

  const pick = (t: Tab) => { setTab(t); setIdx(0); };

  return (
    <div>
      <div className="mb-4 flex gap-5 border-b border-line">
        {(Object.keys(tabs) as Tab[]).map((t) => (
          <button key={t} onClick={() => pick(t)}
            className={cn("-mb-px border-b-2 pb-2 text-sm font-semibold transition",
              t === tab ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink")}>
            {t}
          </button>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-[1fr_140px]">
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-slate-200">
          <AnimatePresence mode="wait">
            <motion.img key={list[idx]} src={list[idx]} alt={`Camry — ${tab}`}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 h-full w-full object-cover" />
          </AnimatePresence>
        </div>
        <div className="flex gap-3 md:flex-col">
          {list.map((src, i) => (
            <button key={src} onClick={() => setIdx(i)}
              className={cn("aspect-video flex-1 overflow-hidden rounded-lg border-2 md:flex-none",
                i === idx ? "border-brand" : "border-transparent opacity-70")}>
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
