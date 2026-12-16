import { motion } from "framer-motion";
import type { TaxiCar } from "../model/data";
import { FavoriteButton } from "@/features/favorites";
import { useModal } from "@/features/modal";
import { Button } from "@/shared/ui/Button";
import { useT } from "@/shared/i18n";

export const TaxiCard = ({ car }: { car: TaxiCar }) => {
  const open = useModal((s) => s.open);
  const { t } = useT();

  const payload = {
    title: `${car.name} ${car.trim}`,
    image: car.image,
    price: `${t("от")} ${car.perDay} ₽/${t("день")}`,
    carId: car.id,
    basePrice: car.price,
    lines: [...car.perks.map((p) => t(p)), `${t("Стоимость авто от")} ${car.price.toLocaleString("ru-RU")} ₽`],
  };

  return (
    <motion.article
      whileHover={{ y: car.sold ? 0 : -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative rounded-2xl border border-line bg-white p-4 shadow-sm transition-shadow hover:shadow-xl"
    >
      <FavoriteButton id={`taxi:${car.id}`} className="absolute right-3 top-3 z-10" />
      <div className="h-36 overflow-hidden">
        <img src={car.image} alt={car.name} loading="lazy" className="h-full w-full object-contain transition duration-500 group-hover:scale-110" />
      </div>
      <h3 className="mt-2 font-bold">{car.name}</h3>
      <p className="text-xs text-muted">{car.trim}</p>
      <p className="mt-2 text-lg font-bold">{t("от")} {car.perDay} ₽/{t("день")}</p>
      <p className="text-xs text-muted">{t("от")} {car.price.toLocaleString("ru-RU")} ₽</p>

      <ul className="my-3 space-y-1.5 text-xs text-muted">
        {car.perks.map((p) => (
          <li key={p} className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{t(p)}</li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="dark" disabled={car.sold} onClick={() => open("details", payload)}>{t("Подробнее")}</Button>
        <Button disabled={car.sold} onClick={() => open("offer", payload)}>{t("Оставить заявку")}</Button>
      </div>
      <Button
        variant="ghost" className="mt-2 w-full" disabled={car.sold}
        onClick={() => open("taxi-calc", { carId: car.id })}
      >
        {t("Рассчитать стоимость")}
      </Button>

      {car.sold && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-slate-700/60 text-center font-bold text-white backdrop-blur-[1px]">
          {t("Автомобиль продан")}
        </div>
      )}
    </motion.article>
  );
};
