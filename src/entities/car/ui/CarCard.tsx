import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Car } from "../model/types";
import { modelPath } from "@/shared/config/routes";
import { Button } from "@/shared/ui/Button";
import { FavoriteButton } from "@/features/favorites";
import { useModal } from "@/features/modal";
import { useT } from "@/shared/i18n";

const rub = (n: number) => n.toLocaleString("ru-RU") + " ₽";

export const CarCard = ({ car }: { car: Car }) => {
  const open = useModal((s) => s.open);
  const { t } = useT();
  const isCamry = car.name.includes("Camry");

  const payload = {
    title: `${car.name} ${car.trim}`,
    image: car.image,
    fit: car.fit,
    basePrice: car.price,
    price: `${t("от")} ${rub(car.price)}`,
    lines: [...car.tags, `${t("Кредит от")} ${rub(car.credit)}/${t("мес")}`, t("Гарантия 3 года"), t("Бесплатная диагностика при покупке")],
    href: isCamry ? modelPath("toyota-camry") : undefined,
  };

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative flex h-full flex-col rounded-2xl border border-line bg-white p-4 shadow-sm transition-shadow hover:shadow-xl"
    >
      <FavoriteButton id={`new:${car.id}`} className="absolute right-3 top-3 z-10" />

      <h3 className="pr-10 text-base font-bold">{car.name}</h3>
      <p className="text-sm text-muted">{car.trim}</p>
      <div className="mt-2 flex flex-wrap gap-1">
        {car.tags.map((tag) => (
          <span key={tag} className="rounded bg-brand px-2 py-0.5 text-[11px] font-medium text-white">{tag}</span>
        ))}
      </div>

      <div className="my-4 h-40 overflow-hidden rounded-xl">
        <img
          src={car.image}
          alt={car.name}
          loading="lazy"
          className={`h-full w-full transition duration-500 group-hover:scale-110 ${car.fit === "cover" ? "object-cover" : "object-contain"}`}
        />
      </div>

      <p className="text-lg font-bold">{t("от")} {rub(car.price)}</p>
      <p className="mb-4 text-xs text-muted">{t("Кредит от")} {rub(car.credit)}/{t("мес")}</p>

      <div className="mt-auto grid grid-cols-2 gap-2">
        <Button onClick={() => open("book", payload)}>{t("Купить")}</Button>
        {isCamry ? (
          <Link to={modelPath("toyota-camry")}>
            <Button variant="dark" className="w-full">{t("Подробнее")}</Button>
          </Link>
        ) : (
          <Button variant="dark" onClick={() => open("details", payload)}>{t("Подробнее")}</Button>
        )}
      </div>
    </motion.article>
  );
};
