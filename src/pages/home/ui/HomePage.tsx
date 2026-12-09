// src/pages/home/ui/HomePage.tsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "@/shared/assets";
import { ROUTES, programPath } from "@/shared/config/routes";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { CarCard, cars } from "@/entities/car";
import { BrandPicker } from "@/widgets/brand-picker";
import { CompetitorBanner } from "@/widgets/competitor-banner";
import { Partners } from "@/widgets/partners";
import { Trust } from "@/widgets/trust";
import { VideoBlock } from "@/widgets/video-block";
import { Reviews } from "@/widgets/reviews";
import { Blog } from "@/widgets/blog";

const slides = [
  {
    title: "Грандиозная распродажа тестового парка!",
    sub: "Узнай свою цену",
    image: img.kias,
  },
  {
    title: "Toyota Camry — владельцем уже сегодня",
    sub: "Выгода до 500 000 ₽",
    image: img.twoCamry,
  },
  {
    title: "Семейный автомобиль от 1,9%",
    sub: "Госпрограмма льготного кредита",
    image: img.family,
  },
];

const offers = [
  {
    title: "Первый автомобиль",
    image: img.girlWithKey,
    to: programPath("first-car"),
  },
  {
    title: "Семейный автомобиль",
    image: img.travelCar,
    to: programPath("family"),
  },
  {
    title: "Экспресс-кредит",
    image: img.fatherWithKid,
    to: programPath("express"),
  },
];

const Hero = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const s = slides[i];

  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-4">
      <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-gradient-to-r from-slate-100 to-slate-200 md:min-h-[380px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-start justify-between gap-4 p-6 pb-12 md:flex-row md:items-center md:p-10"
          >
            <div className="max-w-md">
              <h1 className="text-2xl font-extrabold md:text-4xl">{s.title}</h1>
              <p className="mt-2 text-muted">{s.sub}</p>
              <Link to={ROUTES.catalog}>
                <Button className="mt-5">Смотреть авто</Button>
              </Link>
            </div>
            <img
              src={s.image}
              alt=""
              className="w-full max-w-md object-contain md:w-1/2"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-3 left-6 flex gap-1.5">
          {slides.map((_, n) => (
            <button
              key={n}
              aria-label={`Слайд ${n + 1}`}
              onClick={() => setI(n)}
              className={`h-1.5 rounded-full transition-all ${n === i ? "w-6 bg-brand" : "w-1.5 bg-ink/30"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export const HomePage = () => (
  <>
    <Hero />

    <BrandPicker />

    <Section
      title="Автомобили в наличии с ПТС"
      action={
        <Link to={ROUTES.catalog} className="text-sm font-semibold text-brand">
          Показать все
        </Link>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((c) => (
          <CarCard key={c.id} car={c} />
        ))}
      </div>
    </Section>

    <CompetitorBanner />

    <Section title="Спецпредложения">
      <div className="grid gap-4 sm:grid-cols-3">
        {offers.map((o) => (
          <motion.div key={o.title} whileHover={{ y: -4 }}>
            <Link
              to={o.to}
              className="block overflow-hidden rounded-2xl border border-line bg-white"
            >
              <img
                src={o.image}
                alt={o.title}
                className="h-36 w-full object-cover"
                loading="lazy"
              />
              <p className="p-4 text-sm font-bold">{o.title}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>

    <Partners />
    <Trust />
    <VideoBlock />
    <Reviews />
    <Blog />
  </>
);
