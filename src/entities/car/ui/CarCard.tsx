import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Car } from "../model/types";
import { modelPath } from "@/shared/config/routes";
import { Button } from "@/shared/ui/Button";
import { FavoriteButton } from "@/features/favorites";
import { useModal } from "@/features/modal";

const rub = (n: number) => n.toLocaleString("ru-RU") + " ₽";

export const CarCard = ({ car }: { car: Car }) => {
  const open = useModal((s) => s.open);
  const isCamry = car.name.includes("Camry");

  const payload = {
    title: `${car.name} ${car.trim}`,
    image: car.image,
    fit: car.fit,
    price: `от ${rub(car.price)}`,
    lines: [...car.tags, `Кредит от ${rub(car.credit)}/мес`, "Гарантия 3 года", "Бесплатная диагностика при покупке"],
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
        {car.tags.map((t) => (
          <span key={t} className="rounded bg-brand px-2 py-0.5 text-[11px] font-medium text-white">{t}</span>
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

      <p className="text-lg font-bold">от {rub(car.price)}</p>
      <p className="mb-4 text-xs text-muted">Кредит от {rub(car.credit)}/мес</p>

      <div className="mt-auto grid grid-cols-2 gap-2">
        <Button onClick={() => open("book", payload)}>Купить</Button>
        {isCamry ? (
          <Link to={modelPath("toyota-camry")}>
            <Button variant="dark" className="w-full">Подробнее</Button>
          </Link>
        ) : (
          <Button variant="dark" onClick={() => open("details", payload)}>Подробнее</Button>
        )}
      </div>
    </motion.article>
  );
};
