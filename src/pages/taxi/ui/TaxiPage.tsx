import { img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { Reveal, Stagger, StaggerItem } from "@/shared/ui/Reveal";
import { TaxiCard, taxiCars } from "@/entities/taxi-car";
import { useModal } from "@/features/modal";
import { PageHero } from "@/widgets/page-hero";
import { TaxiCalc } from "@/widgets/taxi-calc";
import { Partners } from "@/widgets/partners";

const income = [
  ["Выручка в день", "4 500 ₽"],
  ["Топливо (ГБО)", "-900 ₽"],
  ["Комиссия агрегатора", "-675 ₽"],
  ["Платёж по кредиту", "-82 ₽"],
  ["Чистый доход в день", "2 843 ₽"],
];

export const TaxiPage = () => {
  const open = useModal((s) => s.open);

  return (
    <>
      <PageHero
        tone="yellow"
        title="Специальное предложение на покупку авто под такси"
        badge="от 82 ₽/день"
        bullets={["Автомобили с ГБО и брендированием", "Одобрение без справок о доходах", "Подключение к агрегаторам"]}
        image={img.taxi}
        formTitle="Оставьте заявку на авто для такси"
      />

      <Section title="Автомобили для такси в наличии">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {taxiCars.map((c) => (
            <StaggerItem key={c.id}>
              <TaxiCard car={c} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <section className="mx-auto max-w-[1200px] px-4 py-6">
        <Reveal>
          <div className="grid items-center gap-6 rounded-2xl bg-ink p-6 text-white md:grid-cols-[1fr_1.2fr] md:p-8">
            <img src={img.taxi2} alt="" className="w-full object-contain" loading="lazy" />
            <div>
              <h3 className="text-xl font-extrabold md:text-2xl">Сколько можно заработать на такси?</h3>
              <dl className="mt-4 divide-y divide-white/10 text-sm">
                {income.map(([k, v], i) => (
                  <div
                    key={k}
                    className={`flex justify-between py-2 ${
                      i === income.length - 1 ? "font-bold text-yellow-300" : "text-white/80"
                    }`}
                  >
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <Button className="mt-4" onClick={() => open("taxi-calc", { tab: "income" })}>
                Рассчитать доход
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <Section title="Калькулятор: сколько стоит авто для такси">
        <TaxiCalc onApply={(p) => open("offer", p)} />
      </Section>

      <Partners />
    </>
  );
};
