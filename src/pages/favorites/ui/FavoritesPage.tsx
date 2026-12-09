import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Section } from "@/shared/ui/Section";
import { cn } from "@/shared/lib/cn";
import { useFavorites } from "@/features/favorites";
import { CarCard, cars } from "@/entities/car";
import { UsedCarCard, usedCars } from "@/entities/used-car";
import { TaxiCard, taxiCars } from "@/entities/taxi-car";

type Kind = "new" | "used" | "taxi";
const tabs: { k: Kind; label: string }[] = [
  { k: "new", label: "Новые авто" },
  { k: "used", label: "С пробегом" },
  { k: "taxi", label: "Такси" },
];

export const FavoritesPage = () => {
  const ids = useFavorites((s) => s.ids);
  const [tab, setTab] = useState<Kind>("new");
  const has = (k: Kind, id: string) => ids.includes(`${k}:${id}`);
  const count = (k: Kind) => ids.filter((i) => i.startsWith(k + ":")).length;

  const lists = {
    new: cars.filter((c) => has("new", c.id)).map((c) => <CarCard key={c.id} car={c} />),
    used: usedCars.filter((c) => has("used", c.id)).map((c) => <UsedCarCard key={c.id} car={c} />),
    taxi: taxiCars.filter((c) => has("taxi", c.id)).map((c) => <TaxiCard key={c.id} car={c} />),
  };

  return (
    <Section title="Избранное" action={<span className="text-sm text-muted">{ids.length} авто в избранном</span>}>
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button key={t.k} onClick={() => setTab(t.k)}
            className={cn("rounded-full border px-4 py-1.5 text-sm font-medium transition",
              tab === t.k ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand")}>
            {t.label} <span className="opacity-70">{count(t.k)}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          {lists[tab].length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{lists[tab]}</div>
          ) : (
            <p className="py-12 text-center text-muted">Здесь пока пусто. Нажмите на сердечко у понравившегося авто.</p>
          )}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
};
