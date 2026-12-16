import { img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { CarCard, cars } from "@/entities/car";
import { programs } from "@/pages/program/model/programs";
import { PageHero } from "@/widgets/page-hero";
import { CreditCalc } from "@/widgets/credit-calc";
import { Partners } from "@/widgets/partners";
import { CompetitorBanner } from "@/widgets/competitor-banner";
import { Trust } from "@/widgets/trust";
import { useModal } from "@/features/modal";
import { Reviews } from "@/widgets/reviews";

const stats = programs[0].stats;
const helpers = [img.adminGirl, img.familyy, img.keyWallet, img.firstKey];

export const ModelCreditPage = () => (
  <>
    <PageHero
      title="Toyota Camry в кредит"
      badge="от 1,9%"
      bullets={[
        "Первоначальный взнос от 0%",
        "Решение за 15 минут",
        "Выгода по Trade-in до 120 000 ₽",
      ]}
      image={img.blackCamry}
      tone="dark"
      calc={{
        title: "Рассчитайте кредит на Camry",
        text: "Выберите взнос и срок, платёж посчитается сразу",
        onClick: () => useModal.getState().open("credit", { title: "Toyota Camry", image: img.blackCamry, basePrice: 1915000 }),
      }}
    />

    <Section title="Преимущества программы">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.text}
            className="rounded-2xl border border-line bg-white p-4 text-center"
          >
            <img
              src={helpers[i]}
              alt=""
              className="mx-auto mb-2 h-14 w-14 object-contain"
              loading="lazy"
            />
            <p className="text-2xl font-extrabold text-brand">{s.value}</p>
            <p className="text-xs text-muted">{s.text}</p>
          </div>
        ))}
      </div>
    </Section>

    <Section title="Купить в кредит">
      <CreditCalc basePrice={1915000} />
    </Section>

    <section className="mx-auto max-w-[1200px] px-4 py-6">
      <div className="grid items-center gap-4 rounded-2xl bg-slate-100 p-6 md:grid-cols-2 md:p-8">
        <h3 className="text-xl font-extrabold md:text-2xl">
          Условия получения кредита
        </h3>
        <img
          src={img.jeepHyundai}
          alt=""
          className="w-full object-contain"
          loading="lazy"
        />
      </div>
    </section>

    <Partners />
    <CompetitorBanner />
    <Trust />
    <Reviews />

    <Section title="Аналоги за те же деньги">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cars
          .filter((c) => c.brand !== "Toyota")
          .slice(0, 3)
          .map((c) => (
            <CarCard key={c.id} car={c} />
          ))}
      </div>
    </Section>
  </>
);
