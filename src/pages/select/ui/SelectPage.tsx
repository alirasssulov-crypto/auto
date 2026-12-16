import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { programs } from "@/pages/program/model/programs";
import { programPath } from "@/shared/config/routes";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { CarRow, newRows, usedRows } from "@/entities/car";
import { FilterPanel, type Filters } from "@/widgets/filter-panel";
import { QuestionsBanner } from "@/widgets/questions-banner";
import { useModal } from "@/features/modal";

export const SelectPage = ({ kind }: { kind: "new" | "used" }) => {
  const open = useModal((s) => s.open);
  const [filters, setFilters] = useState<Filters>({});
  const [count, setCount] = useState(6);

  const list = useMemo(() => {
    const base = kind === "new" ? newRows : usedRows;
    return base.filter((r) => (!filters.brand || r.brand === filters.brand) && (!filters.maxPrice || r.price <= filters.maxPrice));
  }, [kind, filters]);

  return (
    <>
      <Section title={kind === "new" ? "Подбор авто — Новые" : "Подбор авто — С пробегом"}>
        <FilterPanel onApply={setFilters} />

        <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl bg-ink p-5 text-white md:flex-row md:items-center">
          <p className="max-w-xl text-sm font-bold md:text-base">Оставьте заявку на подбор автомобиля и получите дополнительную скидку</p>
          <Button onClick={() => open("offer")}>Получить предложение</Button>
        </div>

        <h2 className="mb-4 mt-8 text-center text-lg font-bold">Автомобили Toyota Corolla 2020 года до 1 500 000 ₽</h2>
        <div className="space-y-3">
          {list.slice(0, count).map((c) => (
            <CarRow key={c.id} car={c} onBuy={() => open("book")} onCredit={() => open("credit", { title: `${c.name} ${c.trim}`, image: c.image, basePrice: c.price })} />
          ))}
          {!list.length && <p className="py-10 text-center text-muted">Нет авто по этим параметрам</p>}
        </div>
        {count < list.length && <div className="mt-6 text-center"><Button onClick={() => setCount((c) => c + 3)}>Показать ещё</Button></div>}
      </Section>

      <Section title="Спецпредложения">
        <div className="grid gap-4 sm:grid-cols-3">
          {programs.slice(0, 3).map((p) => (
            <motion.div key={p.slug} whileHover={{ y: -4 }}>
              <Link to={programPath(p.slug)} className="block overflow-hidden rounded-2xl border border-line bg-white">
                <img src={p.image} alt={p.title} className="h-32 w-full object-cover" loading="lazy" />
                <p className="p-4 text-sm font-bold">{p.title}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <QuestionsBanner />
    </>
  );
};
