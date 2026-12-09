import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "@/shared/assets";
import { ROUTES } from "@/shared/config/routes";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { cn } from "@/shared/lib/cn";
import { UsedCarCard, usedCars } from "@/entities/used-car";
import { CreditCalc } from "@/widgets/credit-calc";
import { CompetitorBanner } from "@/widgets/competitor-banner";
import { LeadForm } from "@/widgets/lead-form";

const photos = [img.camry4, img.camry, img.twoCamry, img.whiteCamry, img.blackCamry];
const perks = [
  { title: "Рассрочка от 0%", image: img.girlInBlack },
  { title: "Выгода по Trade-in", image: img.lovers },
  { title: "Первоначальный взнос 0%", image: img.girlSuit },
];

export const UsedCarPage = () => {
  const { id } = useParams();
  const car = usedCars.find((c) => c.id === id);
  const [idx, setIdx] = useState(0);
  if (!car) return <Navigate to={ROUTES.used} replace />;

  const specs: [string, string][] = [
    ["Год выпуска", String(car.year)], ["Пробег", `${car.mileage.toLocaleString("ru-RU")} км`],
    ["Двигатель", car.engine], ["Коробка", car.gearbox], ["Привод", car.drive], ["Владельцев по ПТС", "1"],
  ];

  return (
    <>
      <section className="mx-auto grid max-w-[1200px] gap-6 px-4 py-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-200">
            <AnimatePresence mode="wait">
              <motion.img key={idx} src={photos[idx]} alt={car.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 h-full w-full object-cover" />
            </AnimatePresence>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {photos.map((p, i) => (
              <button key={i} onClick={() => setIdx(i)}
                className={cn("h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2", i === idx ? "border-brand" : "border-transparent opacity-70")}>
                <img src={p} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-extrabold md:text-3xl">{car.name} {car.year}</h1>
          <p className="mt-1 text-2xl font-bold">{car.price.toLocaleString("ru-RU")} ₽</p>
          <p className="text-sm text-muted">Кредит от {car.credit.toLocaleString("ru-RU")} ₽/мес</p>
          <dl className="mt-4 divide-y divide-line rounded-xl border border-line bg-white text-sm">
            {specs.map(([k, v]) => (
              <div key={k} className="flex justify-between px-4 py-2.5"><dt className="text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-4"><LeadForm title="Забронировать авто" cta="Забронировать" /></div>
        </div>
      </section>

      <Section title="Преимущества покупки у нас">
        <div className="grid gap-4 md:grid-cols-3">
          {perks.map((p) => (
            <div key={p.title} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
              <img src={p.image} alt="" className="h-20 w-16 object-cover object-top" loading="lazy" />
              <p className="font-bold">{p.title}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Рассчитайте кредит"><CreditCalc basePrice={car.price} /></Section>

      <Section title={`Описание ${car.name} ${car.year} ${car.engine.split(" ")[0]} AT Стандарт`}>
        <p className="max-w-3xl text-sm leading-relaxed text-muted">
          Автомобиль прошёл полную диагностику (110 пунктов), юридическую проверку и предпродажную подготовку. История обслуживания у официального дилера, один владелец по ПТС, без участия в ДТП. Гарантия на технику 6 месяцев.
        </p>
        <div className="mt-4"><Button>Скачать отчёт</Button></div>
      </Section>

      <CompetitorBanner />

      <Section title="Автомобили с пробегом за эти же деньги">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {usedCars.filter((c) => c.id !== car.id && !c.sold).slice(0, 3).map((c) => <UsedCarCard key={c.id} car={c} />)}
        </div>
      </Section>
    </>
  );
};
