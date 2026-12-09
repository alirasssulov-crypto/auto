import { useMemo, useState } from "react";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { UsedCarCard, usedCars } from "@/entities/used-car";
import { BrandPicker } from "@/widgets/brand-picker";
import { Blog } from "@/widgets/blog";

type Sort = "price" | "mileage";

export const UsedPage = () => {
  const [sort, setSort] = useState<Sort>("price");
  const [count, setCount] = useState(6);
  const list = useMemo(() => [...usedCars].sort((a, b) => a[sort] - b[sort]).slice(0, count), [sort, count]);

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-4 pt-6"><h1 className="text-2xl font-bold md:text-3xl">Авто с пробегом</h1></div>
      <BrandPicker />
      <Section
        title="Автомобили в наличии"
        action={
          <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}
            className="h-10 rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand">
            <option value="price">Сначала дешевле</option>
            <option value="mileage">Меньший пробег</option>
          </select>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => <UsedCarCard key={c.id} car={c} />)}
        </div>
        {count < usedCars.length && (
          <div className="mt-6 text-center"><Button onClick={() => setCount((c) => c + 3)}>Показать ещё</Button></div>
        )}
      </Section>
      <Blog />
    </>
  );
};
