// src/pages/insurance/ui/InsurancePage.tsx
import { motion } from "framer-motion";
import { img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { Stagger, StaggerItem } from "@/shared/ui/Reveal";
import { useModal } from "@/features/modal";
import { PageHero } from "@/widgets/page-hero";
import { Partners } from "@/widgets/partners";
import { Trust } from "@/widgets/trust";
import { InsuranceCalc } from "@/widgets/insurance-calc";

const tariffs = [
  { title: "Доступное КАСКО", items: ["Угон и ущерб", "Франшиза от 15 000 ₽", "Оплата в рассрочку"] },
  { title: "Оптимальное КАСКО", items: ["Угон, ущерб, стёкла", "Эвакуатор", "Аварийный комиссар"], accent: true },
  { title: "Полное КАСКО", items: ["Без франшизы", "Ремонт у дилера", "Подменный автомобиль"] },
];

const types = [
  { t: "КАСКО", i: img.umbrella },
  { t: "ОСАГО", i: img.osago },
];

const osagoPoints = [
  "Электронный полис действует так же, как бумажный",
  "Не нужно ехать в офис",
  "Оплата картой онлайн",
  "Скидка за безаварийную езду",
];

export const InsurancePage = () => {
  const open = useModal((s) => s.open);

  return (
    <>
      <PageHero
        tone="dark"
        title="Страховые полисы без комиссий и надбавок"
        bullets={["Расчёт онлайн за 2 минуты", "Официальные страховые компании", "Полис на email сразу после оплаты"]}
        image={img.collegeBanner}
        formTitle="Получите страховое предложение"
      />

      <Section title="Выберите страховку">
        <Stagger className="grid gap-4 md:grid-cols-2">
          {types.map((x) => (
            <StaggerItem key={x.t}>
              <motion.div
                whileHover={{ y: -4 }}
                className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-lg"
              >
                <img src={x.i} alt="" className="h-20 w-20 object-contain" />
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{x.t}</h3>
                  <p className="text-sm text-muted">Рассчитать стоимость</p>
                </div>
                <Button onClick={() => open("insurance-calc", { insurance: x.t === "ОСАГО" ? "osago" : "kasko" })}>Рассчитать</Button>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section title="Калькулятор страховки">
        <InsuranceCalc onApply={(p) => open("offer", p)} />
      </Section>

      <Section title="Оформить ОСАГО легко и удобно">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <ul className="space-y-3 text-sm text-muted">
            {osagoPoints.map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                {t}
              </li>
            ))}
            <li>
              <Button className="mt-2" onClick={() => open("offer", { title: "ОСАГО" })}>
                Оформить полис
              </Button>
            </li>
          </ul>
          <img
            src={img.inShuring}
            alt="Полис ОСАГО"
            loading="lazy"
            className="w-full max-w-md justify-self-center object-contain"
          />
        </div>
      </Section>

      <Section title="Выбрать своё КАСКО просто и выгодно">
        <Stagger className="grid gap-4 md:grid-cols-3">
          {tariffs.map((t) => (
            <StaggerItem key={t.title}>
              <motion.div
                whileHover={{ y: -6 }}
                className={`h-full rounded-2xl border bg-white p-5 transition-shadow hover:shadow-xl ${
                  t.accent ? "border-brand shadow-lg" : "border-line"
                }`}
              >
                <h3 className="font-bold">{t.title}</h3>
                <ul className="my-4 space-y-2 text-sm text-muted">
                  {t.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                      {i}
                    </li>
                  ))}
                </ul>
                <Button className="w-full" onClick={() => open("offer", { title: t.title })}>
                  Оформить полис
                </Button>
              </motion.div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Partners title="Наши партнеры" />
      <Trust />
    </>
  );
};
