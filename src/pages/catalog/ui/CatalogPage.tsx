import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { brandLogos } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { Stagger, StaggerItem } from "@/shared/ui/Reveal";
import { CarCard, cars } from "@/entities/car";
import { useModal } from "@/features/modal";
import { cn } from "@/shared/lib/cn";

export const CatalogPage = () => {
  const [brand, setBrand] = useState<string | null>(null);
  const open = useModal((s) => s.open);

  const counts = useMemo(() => {
    const m: Record<string, number> = {};
    cars.forEach((c) => { m[c.brand] = (m[c.brand] ?? 0) + 1; });
    return m;
  }, []);

  const list = useMemo(() => (brand ? cars.filter((c) => c.brand === brand) : cars), [brand]);
  const logo = brandLogos.find((b) => b.name === brand)?.logo;

  return (
    <Section title="Каталог авто" action={<span className="text-sm text-muted">{list.length} авто</span>}>
      {/* Фильтр с логотипами марок */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setBrand(null)}
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-semibold transition",
            brand === null ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand",
          )}
        >
          Все · {cars.length}
        </button>

        {brandLogos.map((b) => {
          const n = counts[b.name] ?? 0;
          const active = brand === b.name;
          return (
            <motion.button
              key={b.name}
              whileTap={{ scale: 0.94 }}
              onClick={() => setBrand(b.name)}
              className={cn(
                "flex items-center gap-2 rounded-full border py-1.5 pl-2 pr-3.5 text-sm font-medium transition",
                active ? "border-brand bg-brand text-white shadow-md" : "border-line bg-white hover:border-brand",
                !n && !active && "opacity-50",
              )}
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white">
                <img src={b.logo} alt="" className="h-5 w-5 object-contain" />
              </span>
              {b.name}
              {n > 0 && (
                <span className={cn("rounded-full px-1.5 text-[11px]", active ? "bg-white/25" : "bg-slate-100 text-muted")}>{n}</span>
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {list.length ? (
          <Stagger key={brand ?? "all"} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => (
              <StaggerItem key={c.id}><CarCard car={c} /></StaggerItem>
            ))}
          </Stagger>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="rounded-2xl border border-dashed border-line bg-white py-14 text-center"
          >
            {logo && <img src={logo} alt={brand ?? ""} className="mx-auto h-16 w-16 object-contain" />}
            <p className="mt-3 text-lg font-bold">{brand}: сейчас нет в наличии</p>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted">Оставьте заявку, и мы подберём {brand} под ваш бюджет и привезём под заказ.</p>
            <Button className="mt-5" onClick={() => open("offer", { title: `Подбор ${brand}` })}>Оставить заявку</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
};
