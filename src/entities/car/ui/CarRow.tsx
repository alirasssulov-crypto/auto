import { motion } from "framer-motion";
import type { CarRowData } from "../model/rows";
import { Button } from "@/shared/ui/Button";
import { useT } from "@/shared/i18n";

const rub = (n: number) => n.toLocaleString("ru-RU") + " ₽";

type Props = { car: CarRowData; onBuy?: () => void; onCredit?: () => void };

export const CarRow = ({ car, onBuy, onCredit }: Props) => {
  const { t } = useT();
  return (
  <motion.article layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} whileHover={{ y: -2 }}
    className="grid items-center gap-3 rounded-xl border border-line bg-white p-4 md:grid-cols-[160px_1.2fr_1.4fr_auto]">
    <img src={car.image} alt={car.name} loading="lazy" className="h-24 w-full object-contain" />
    <div>
      <h3 className="font-bold">{car.name}</h3>
      <p className="text-xs text-muted">{car.trim}</p>
    </div>
    <dl className="grid grid-cols-3 gap-2 text-xs">
      {car.specs.map(([k, v]) => (
        <div key={k}><dt className="text-muted">{k}</dt><dd className="font-medium">{v}</dd></div>
      ))}
    </dl>
    <div className="md:text-right">
      <p className="text-lg font-bold">{t("от")} {rub(car.price)}</p>
      <p className="text-xs text-muted">{t("Кредит от")} {rub(car.credit)}/{t("мес")}</p>
      <div className="mt-2 flex gap-2 md:justify-end">
        <Button className="h-9 px-3" onClick={onBuy}>{t("Купить")}</Button>
        <Button variant="dark" className="h-9 px-3" onClick={onCredit}>{t("В кредит")}</Button>
      </div>
    </div>
  </motion.article>
  );
};
