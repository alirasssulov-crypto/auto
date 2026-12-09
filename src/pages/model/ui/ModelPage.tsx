import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "@/shared/assets";
import { modelCreditPath } from "@/shared/config/routes";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { Reveal } from "@/shared/ui/Reveal";
import { CarCard, cars, camryColors } from "@/entities/car";
import { useModal } from "@/features/modal";
import { TrimList } from "@/widgets/trim-list";
import { CreditCalc } from "@/widgets/credit-calc";
import { Gallery } from "@/widgets/gallery";
import { Trust } from "@/widgets/trust";
import { Reviews } from "@/widgets/reviews";
import { Blog } from "@/widgets/blog";

const colorImage = { black: img.blackCamry, white: img.whiteCamry } as const;

const features = [
  { title: "Безопасность", items: ["7 подушек безопасности", "Система стабилизации", "Камера заднего вида", "Контроль слепых зон"] },
  { title: "Экстерьер", items: ["Светодиодные фары", "Литые диски 17\"", "Хромированная решётка", "Датчик дождя"] },
  { title: "Интерьер", items: ["Климат-контроль", "Мультимедиа 9\"", "Подогрев сидений", "Круиз-контроль"] },
];

const perks = [
  { title: "Рассрочка от 0%", text: "Без переплаты на срок до 36 месяцев", image: img.girlInBlack },
  { title: "Выгода по Trade-in", text: "Оценим ваш автомобиль за 15 минут", image: img.lovers },
  { title: "Первоначальный взнос 0%", text: "Одобрение кредита в день обращения", image: img.girlSuit },
];

export const ModelPage = () => {
  const [color, setColor] = useState<(typeof camryColors)[number]["id"]>("black");
  const open = useModal((s) => s.open);

  return (
    <>
      {/* Hero */}
      <div className="mx-auto max-w-[1200px] px-4 pt-4">
        <div className="grid items-center gap-4 rounded-2xl bg-gradient-to-r from-slate-100 to-slate-200 p-6 md:grid-cols-2 md:p-10">
          <div>
            <h1 className="text-3xl font-extrabold md:text-4xl">Toyota Camry</h1>
            <p className="mt-2 text-muted">Цена от</p>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <span className="text-2xl font-bold">700 000 ₽</span>
              <span className="rounded bg-brand px-2 py-0.5 text-xs font-medium text-white">Выгода до 500 000 ₽</span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              {camryColors.map((c) => (
                <button
                  key={c.id}
                  aria-label={c.label}
                  onClick={() => setColor(c.id)}
                  style={{ background: c.hex }}
                  className={`h-7 w-7 rounded-full border-2 transition ${
                    c.id === color ? "scale-110 border-brand" : "border-slate-300"
                  }`}
                />
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => open("offer")}>Получить специальную цену</Button>
              <Link to={modelCreditPath("toyota-camry")}>
                <Button variant="dark" className="w-full">Купить в кредит</Button>
              </Link>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.img
              key={color}
              src={colorImage[color]}
              alt="Toyota Camry"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
              className="w-full object-contain"
            />
          </AnimatePresence>
        </div>
      </div>

      <Section title="Автомобили Toyota Camry в наличии">
        <TrimList />
      </Section>

      <Section title="Что входит в комплектацию">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-line bg-white p-5">
              <h3 className="mb-3 font-bold">{f.title}</h3>
              <ul className="space-y-2 text-sm text-muted">
                {f.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Преимущества покупки у нас">
        <div className="grid gap-4 md:grid-cols-3">
          {perks.map((p) => (
            <div key={p.title} className="flex items-center gap-4 overflow-hidden rounded-2xl border border-line bg-white p-4">
              <img src={p.image} alt="" className="h-24 w-20 shrink-0 object-cover object-top" loading="lazy" />
              <div>
                <h3 className="font-bold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Рассчитайте выгоду">
        <CreditCalc basePrice={1915000} />
      </Section>

      {/* Баннер */}
      <section className="mx-auto max-w-[1200px] px-4 py-6">
        <Reveal>
          <div className="grid items-center gap-4 rounded-2xl bg-slate-100 p-6 md:grid-cols-2 md:p-8">
            <div>
              <h3 className="text-xl font-extrabold md:text-2xl">Станьте владельцем Toyota Camry уже сегодня</h3>
              <p className="mt-2 text-sm text-muted">Ваше персональное предложение</p>
              <Button className="mt-4 w-full sm:w-auto" onClick={() => open("offer")}>
                Получить предложение
              </Button>
            </div>
            <img src={img.whiteCamry} alt="" className="w-full object-contain" loading="lazy" />
          </div>
        </Reveal>
      </section>

      <Section title="Фото">
        <Gallery />
      </Section>

      <Section title="Похожие предложения">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cars
            .filter((c) => c.brand !== "Toyota")
            .slice(0, 3)
            .map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
        </div>
      </Section>

      <Trust />
      <Reviews />
      <Blog />
    </>
  );
};
