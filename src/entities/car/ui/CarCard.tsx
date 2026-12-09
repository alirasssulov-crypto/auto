import { motion } from "framer-motion";
import type { Car } from "../model/types";
import { Button } from "@/shared/ui/Button";
import { Link } from "react-router-dom";
import { modelPath } from "@/shared/config/routes";
import { FavoriteButton } from "@/features/favorites";

const rub = (n: number) => n.toLocaleString("ru-RU") + " ₽";

export const CarCard = ({ car }: { car: Car }) => (
  <motion.article
    whileHover={{ y: -4 }}
    className="flex flex-col rounded-2xl border border-line bg-white p-4 shadow-sm relative "
  >
    <FavoriteButton id={`new:${car.id}`} className="absolute right-3 top-3" />
    <h3 className="text-base font-bold">{car.name}</h3>
    <p className="text-sm text-muted">{car.trim}</p>
    <div className="mt-2 flex flex-wrap gap-1">
      {car.tags.map((t) => (
        <span
          key={t}
          className="rounded bg-brand px-2 py-0.5 text-[11px] font-medium text-white"
        >
          {t}
        </span>
      ))}
    </div>
    <img
      src={car.image}
      alt={car.name}
      loading="lazy"
      className="my-4 h-36 w-full object-contain"
    />
    <p className="text-lg font-bold">от {rub(car.price)}</p>
    <p className="mb-4 text-xs text-muted">Кредит от {rub(car.credit)}/мес</p>
    <div className="mt-auto grid grid-cols-2 gap-2">
      <Button>Купить</Button>
      <Link to={modelPath("toyota-camry")}>
        <Button variant="dark" className="w-full">
          Подробнее
        </Button>
      </Link>
    </div>
  </motion.article>
);
