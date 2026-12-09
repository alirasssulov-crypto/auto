import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { cn } from "@/shared/lib/cn";

type Kind = "new" | "used" | "taxi";
type Item = { id: string; name: string; image: string; specs: Record<string, string> };

const rows = ["Комплектация", "Двигатель", "Мощность", "Коробка", "Привод", "Кузов", "Расход", "Год", "Пробег", "Цена"];

const mk = (id: string, name: string, image: string, extra: Partial<Record<string, string>> = {}): Item => ({
  id, name, image,
  specs: {
    Комплектация: "Стандарт", Двигатель: "2.0 л", Мощность: "150 л.с.", Коробка: "Автомат", Привод: "Передний",
    Кузов: "Седан", Расход: "7,5 л/100 км", Год: "2021", Пробег: "0 км", Цена: "1 915 000 ₽", ...extra,
  },
});

const data: Record<Kind, Item[]> = {
  new: [mk("a", "Toyota Camry", img.blackCamry), mk("b", "Skoda Octavia", img.nordoSkoda, { Двигатель: "1.6 л", Мощность: "110 л.с.", Цена: "1 615 000 ₽" }), mk("c", "Kia Rio", img.kiaRio, { Двигатель: "1.6 л", Мощность: "123 л.с.", Цена: "1 190 000 ₽" })],
  used: [mk("d", "Toyota Camry 2013", img.camry4, { Год: "2013", Пробег: "115 000 км", Цена: "850 000 ₽" }), mk("e", "Toyota Camry 2013", img.camry, { Год: "2013", Пробег: "98 000 км", Цена: "920 000 ₽" }), mk("f", "Toyota Camry 2013", img.twoCamry, { Год: "2013", Пробег: "134 000 км", Цена: "790 000 ₽" })],
  taxi: [mk("g", "Lada Granta Liftback", img.taxi1, { Двигатель: "1.6 л", Мощность: "90 л.с.", Коробка: "Механика", Кузов: "Лифтбек", Цена: "от 82 ₽/день" }), mk("h", "Lada Granta Liftback", img.taxi2, { Двигатель: "1.6 л", Коробка: "Механика", Кузов: "Лифтбек", Цена: "от 82 ₽/день" }), mk("i", "Volkswagen Polo", img.taxi, { Двигатель: "1.6 л", Мощность: "110 л.с.", Цена: "от 95 ₽/день" })],
};

const tabs: { k: Kind; label: string }[] = [{ k: "new", label: "Новые" }, { k: "used", label: "С пробегом" }, { k: "taxi", label: "Такси" }];

export const ComparePage = () => {
  const [kind, setKind] = useState<Kind>("new");
  const [removed, setRemoved] = useState<string[]>([]);
  const items = data[kind].filter((i) => !removed.includes(i.id));

  return (
    <Section title="Сравнение" action={
      <div className="flex gap-2">
        {tabs.map((t) => (
          <button key={t.k} onClick={() => setKind(t.k)}
            className={cn("rounded-full border px-3 py-1 text-xs font-medium transition", kind === t.k ? "border-brand bg-brand text-white" : "border-line bg-white")}>
            {t.label}
          </button>
        ))}
      </div>
    }>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr>
              <th className="w-36 p-3" />
              <AnimatePresence>
                {items.map((i) => (
                  <motion.th key={i.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-3 align-top">
                    <img src={i.image} alt={i.name} className="mx-auto h-20 object-contain" />
                    <p className="mt-1 font-bold">{i.name}</p>
                    <button className="text-xs font-normal text-brand" onClick={() => setRemoved((r) => [...r, i.id])}>Убрать</button>
                  </motion.th>
                ))}
              </AnimatePresence>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r} className="border-t border-line">
                <td className="p-3 text-muted">{r}</td>
                {items.map((i) => <td key={i.id} className={cn("p-3 text-center", r === "Цена" && "font-bold")}>{i.specs[r]}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        {!items.length && <p className="p-8 text-center text-muted">Нет авто для сравнения</p>}
      </div>
      {removed.length > 0 && <button className="mt-3 text-sm text-brand" onClick={() => setRemoved([])}>Вернуть убранные</button>}
    </Section>
  );
};
