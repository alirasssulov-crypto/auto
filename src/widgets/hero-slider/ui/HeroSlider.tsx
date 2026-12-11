import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, type PanInfo, type Variants } from "framer-motion";
import { img } from "@/shared/assets";
import { ROUTES, modelPath, programPath } from "@/shared/config/routes";
import { Button } from "@/shared/ui/Button";
import { useModal } from "@/features/modal";

const DURATION = 6; // секунд на слайд

const slides = [
  { image: img.twoCamry, title: "Toyota Camry — владельцем уже сегодня", sub: "Выгода до 500 000 ₽ и кредит от 1,9%", to: modelPath("toyota-camry"), label: "Смотреть Camry" },
  { image: img.jeepToyota, title: "Грандиозная распродажа тестового парка!", sub: "Узнай свою цену на внедорожники и кроссоверы", to: ROUTES.catalog, label: "Смотреть авто" },
  { image: img.blackSkodaPhoto, title: "Skoda Octavia в наличии с ПТС", sub: "Trade-in, рассрочка 0% и подарки при покупке", to: ROUTES.catalog, label: "В каталог" },
  { image: img.kias, title: "Семейный автомобиль от 1,9%", sub: "Госпрограмма льготного кредитования −10%", to: programPath("family"), label: "Узнать условия" },
];

const text: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
};
const line: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export const HeroSlider = () => {
  const [i, setI] = useState(0);
  const open = useModal((s) => s.open);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), []);

  useEffect(() => {
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), DURATION * 1000);
    return () => clearTimeout(t);
  }, [i]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80) go(i + 1);
    else if (info.offset.x > 80) go(i - 1);
  };

  const s = slides[i];

  return (
    <section className="relative h-[calc(100svh-4rem)] max-h-[860px] min-h-[540px] w-full overflow-hidden bg-ink">
      {/* Фон: плавная смена + медленный зум */}
      <AnimatePresence>
        <motion.img
          key={s.image}
          src={s.image}
          alt=""
          initial={{ opacity: 0, scale: 1.18 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 0.9 }, scale: { duration: DURATION + 1, ease: "linear" } }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/10" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/60 to-transparent" />

      {/* Контент (можно свайпать) */}
      <motion.div
        drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.15} onDragEnd={onDragEnd}
        className="relative mx-auto flex h-full max-w-[1200px] cursor-grab flex-col justify-center px-4 active:cursor-grabbing"
      >
        <motion.div key={i} variants={text} initial="hidden" animate="show" className="max-w-2xl text-white">
          <motion.span variants={line} className="inline-block rounded-full bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wide">
            Официальный дилер
          </motion.span>
          <motion.h1 variants={line} className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl md:text-6xl">
            {s.title}
          </motion.h1>
          <motion.p variants={line} className="mt-4 text-base text-white/80 md:text-xl">{s.sub}</motion.p>
          <motion.div variants={line} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={s.to}><Button className="h-12 w-full px-7 text-base sm:w-auto">{s.label}</Button></Link>
            <Button variant="ghost" className="h-12 border-white/40 bg-white/10 px-7 text-base text-white backdrop-blur hover:bg-white hover:text-ink" onClick={() => open("offer")}>
              Получить предложение
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Низ: прогресс + стрелки */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 pb-6">
          <div className="flex flex-1 gap-2">
            {slides.map((_, n) => (
              <button key={n} aria-label={`Слайд ${n + 1}`} onClick={() => go(n)} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/30">
                {n === i && (
                  <motion.span
                    key={i}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: DURATION, ease: "linear" }}
                    className="block h-full bg-brand"
                  />
                )}
                {n < i && <span className="block h-full w-full bg-white/80" />}
              </button>
            ))}
          </div>
          <span className="hidden text-sm font-semibold text-white sm:block">
            {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <div className="flex gap-2">
            {[{ d: -1, p: "m15 6-6 6 6 6" }, { d: 1, p: "m9 6 6 6-6 6" }].map((b) => (
              <button key={b.d} aria-label={b.d < 0 ? "Назад" : "Вперёд"} onClick={() => go(i + b.d)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur transition hover:bg-white hover:text-ink">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d={b.p} /></svg>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
