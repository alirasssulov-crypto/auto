import { useState } from "react";
import { Button } from "@/shared/ui/Button";
import { bodyTypes } from "@/shared/assets";

export type Filters = { brand?: string; maxPrice?: number; body?: string };

const sel = "h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none focus:border-brand";
const brands = ["Toyota", "Skoda", "Kia"];
const prices = [1000000, 1200000, 1500000, 2000000];

export const FilterPanel = ({ onApply }: { onApply: (f: Filters) => void }) => {
  const [f, setF] = useState<Filters>({});

  return (
    <div className="grid gap-3 rounded-2xl border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto_auto]">
      <select className={sel} value={f.brand ?? ""} onChange={(e) => setF({ ...f, brand: e.target.value || undefined })}>
        <option value="">Любая марка</option>
        {brands.map((b) => <option key={b}>{b}</option>)}
      </select>
      <select className={sel} value={f.maxPrice ?? ""} onChange={(e) => setF({ ...f, maxPrice: e.target.value ? +e.target.value : undefined })}>
        <option value="">Любая цена</option>
        {prices.map((p) => <option key={p} value={p}>до {p.toLocaleString("ru-RU")} ₽</option>)}
      </select>
      <select className={sel} value={f.body ?? ""} onChange={(e) => setF({ ...f, body: e.target.value || undefined })}>
        <option value="">Любой кузов</option>
        {bodyTypes.map((b) => <option key={b.name}>{b.name}</option>)}
      </select>
      <Button onClick={() => onApply(f)}>Показать</Button>
      <Button variant="ghost" onClick={() => { setF({}); onApply({}); }}>Сбросить</Button>
    </div>
  );
};
