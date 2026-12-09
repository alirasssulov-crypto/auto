import { motion } from "framer-motion";
import { img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { Partners } from "@/widgets/partners";

const cities = ["Москва", "Санкт-Петербург", "Казань", "Нижний Новгород", "Екатеринбург", "Самара", "Краснодар", "Ростов-на-Дону", "Уфа", "Воронеж", "Новосибирск", "Пермь"];
const stats = [["15 лет", "на рынке"], ["120 000+", "довольных клиентов"], ["25", "автомобильных брендов"]];
const text = [
  "ABC AUTO — официальный дилер ведущих мировых производителей. Мы помогаем выбрать, оформить в кредит и обслужить автомобиль на всех этапах владения.",
  "В наших автосалонах представлены новые и подержанные автомобили, действуют программы Trade-in, рассрочки и льготного кредитования с господдержкой.",
  "Мы работаем честно: прозрачная цена, никаких скрытых комиссий, гарантия на технику и собственный техцентр.",
];

export const AboutPage = () => (
  <>
    <Section title="О компании">
      <div className="max-w-3xl space-y-3 text-sm leading-relaxed text-muted">
        {text.map((t) => <p key={t}>{t}</p>)}
      </div>
    </Section>

    <Section title="Фото автосалона">
      <div className="grid gap-3 sm:grid-cols-3">
        {[img.office, img.mazerrati, img.redVolk].map((s, i) => (
          <motion.img key={i} src={s} alt="Автосалон" loading="lazy" whileHover={{ scale: 1.02 }} className="aspect-[4/3] w-full rounded-2xl object-cover" />
        ))}
      </div>
    </Section>

    <Section title="Мы в городах России">
      <div className="grid items-center gap-6 rounded-2xl border border-line bg-white p-6 md:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="text-6xl font-extrabold text-brand">12</p>
          <p className="text-sm text-muted">городов присутствия</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {stats.map(([a, b]) => (
              <div key={b}><p className="font-bold">{a}</p><p className="text-xs text-muted">{b}</p></div>
            ))}
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-3">
          {cities.map((c) => (
            <li key={c} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-brand" />{c}</li>
          ))}
        </ul>
      </div>
    </Section>

    <Partners title="Банки-партнеры" />
  </>
);
