import { useParams, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { img } from "@/shared/assets";
import { ROUTES } from "@/shared/config/routes";
import { Section } from "@/shared/ui/Section";
import { PageHero } from "@/widgets/page-hero";
import { CreditCalc } from "@/widgets/credit-calc";
import { Partners } from "@/widgets/partners";
import { CompetitorBanner } from "@/widgets/competitor-banner";
import { Trust } from "@/widgets/trust";
import { VideoBlock } from "@/widgets/video-block";
import { Reviews } from "@/widgets/reviews";
import { programs, conditions, documents } from "../model/programs";

const helpers = [img.adminGirl, img.familyy, img.keyWallet, img.firstKey];

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2 text-sm text-muted">
    {items.map((i) => (
      <li key={i} className="flex gap-2">
        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
        {i}
      </li>
    ))}
  </ul>
);

export const ProgramPage = () => {
  const { slug } = useParams();
  const p = programs.find((x) => x.slug === slug);
  if (!p) return <Navigate to={ROUTES.credit} replace />;

  return (
    <>
      <PageHero
        title={p.title}
        badge={p.badge}
        bullets={p.bullets}
        image={p.image}
        tone={p.tone}
      />

      <Section title="Преимущества программы">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {p.stats.map((s, i) => (
            <motion.div
              key={s.text}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-line bg-white p-4 text-center"
            >
              <img
                src={helpers[i]}
                alt=""
                loading="lazy"
                className="mx-auto mb-2 h-14 w-14 object-contain"
              />
              <p className="text-2xl font-extrabold text-brand">{s.value}</p>
              <p className="text-xs text-muted">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section title="Ваш будущий автомобиль">
        <div className="mb-4 flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
          <img src={img.corolla6} alt="" className="h-20 w-32 object-contain" />
          <div>
            <p className="font-bold">Toyota Corolla 1.6 MT</p>
            <p className="text-sm text-muted">от 980 000 ₽</p>
          </div>
        </div>
        <CreditCalc basePrice={980000} />
      </Section>

      <Section title="Условия и документы">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="mb-3 font-bold">Условия получения</h3>
            <List items={conditions} />
          </div>
          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="mb-3 font-bold">Необходимые документы</h3>
            <List items={documents} />
          </div>
        </div>
      </Section>

      <section className="mx-auto max-w-[1200px] px-4 py-6">
        <div className="grid items-center gap-4 rounded-2xl bg-slate-100 p-6 md:grid-cols-2 md:p-8">
          <div>
            <h3 className="text-xl font-extrabold md:text-2xl">
              Условия получения кредита
            </h3>
            <List
              items={[
                "Без подтверждения дохода",
                "Без первоначального взноса",
                "Без скрытых комиссий",
              ]}
            />
          </div>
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
      <VideoBlock title={`${p.title}: как это работает`} />
      <Reviews />
    </>
  );
};
