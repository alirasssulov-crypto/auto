import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { camryTrims, type Trim } from "@/entities/car";
import { img } from "@/shared/assets";
import { useModal } from "@/features/modal";
import { Button } from "@/shared/ui/Button";
import { cn } from "@/shared/lib/cn";

const rub = (n: number) => n.toLocaleString("ru-RU") + " ₽";
const engines = ["2.0 AT", "2.5 AT"] as const;

const Row = ({ t }: { t: Trim }) => {
  const open = useModal((s) => s.open);
  const title = `Toyota Camry ${t.engine} ${t.name}`;
  const payload = {
    title,
    image: img.blackCamry,
    price: rub(t.price),
    basePrice: t.price,
    lines: [`${t.year} год`, `Мощность ${t.power}`, `Привод: ${t.drive}`, `Кредит от ${rub(t.credit)}/мес`],
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      whileHover={{ x: 4 }}
      className="grid grid-cols-2 items-center gap-3 rounded-xl border border-line bg-white p-4 transition-shadow hover:shadow-md md:grid-cols-[1.4fr_1fr_1fr_1fr_auto]"
    >
      <div className="col-span-2 md:col-span-1">
        <p className="font-bold">{title}</p>
        <p className="text-xs text-muted">{t.year} год</p>
      </div>
      <p className="text-sm">{t.power}</p>
      <p className="text-sm">{t.drive}</p>
      <div>
        <p className="font-bold">{rub(t.price)}</p>
        <p className="text-xs text-muted">от {rub(t.credit)}/мес</p>
      </div>
      <div className="col-span-2 flex gap-2 md:col-span-1">
        <Button className="flex-1" onClick={() => open("book", payload)}>Купить</Button>
        <Button variant="dark" className="flex-1" onClick={() => open("details", payload)}>Подробнее</Button>
      </div>
    </motion.div>
  );
};

export const TrimList = () => {
  const [engine, setEngine] = useState<(typeof engines)[number]>("2.0 AT");
  const list = camryTrims.filter((t) => t.engine === engine);

  return (
    <div>
      <div className="mb-4 flex gap-2">
        {engines.map((e) => (
          <button
            key={e}
            onClick={() => setEngine(e)}
            className={cn(
              "rounded-full border px-5 py-1.5 text-sm font-semibold transition",
              e === engine ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand",
            )}
          >
            {e}
          </button>
        ))}
      </div>
      <motion.div layout className="space-y-3">
        <AnimatePresence mode="popLayout">
          {list.map((t) => <Row key={t.id} t={t} />)}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
