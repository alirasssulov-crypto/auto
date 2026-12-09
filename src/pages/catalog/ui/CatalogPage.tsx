import { useMemo, useState } from "react";
import { CarCard, cars, brands } from "@/entities/car";
import { Section } from "@/shared/ui/Section";
import { cn } from "@/shared/lib/cn";

export const CatalogPage = () => {
  const [brand, setBrand] = useState<string | null>(null);
  const list = useMemo(() => (brand ? cars.filter((c) => c.brand === brand) : cars), [brand]);

  return (
    <Section title="Каталог авто">
      <div className="mb-6 flex flex-wrap gap-2">
        {[null, ...brands].map((b) => (
          <button key={b ?? "all"} onClick={() => setBrand(b)}
            className={cn("rounded-full border px-4 py-1.5 text-sm transition",
              brand === b ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand")}>
            {b ?? "Все"}
          </button>
        ))}
      </div>
      {list.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      ) : (
        <p className="py-12 text-center text-muted">По этой марке пока нет авто — выберите другую.</p>
      )}
    </Section>
  );
};
