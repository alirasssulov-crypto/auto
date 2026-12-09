import { motion } from "framer-motion";
import type { TaxiCar } from "../model/data";
import { FavoriteButton } from "@/features/favorites";
import { Button } from "@/shared/ui/Button";

export const TaxiCard = ({ car }: { car: TaxiCar }) => (
  <motion.article
    whileHover={{ y: -4 }}
    className="relative rounded-2xl border border-line bg-white p-4 shadow-sm"
  >
    <FavoriteButton
      id={`taxi:${car.id}`}
      className="absolute right-3 top-3 z-10"
    />
    <img
      src={car.image}
      alt={car.name}
      loading="lazy"
      className="h-36 w-full object-contain"
    />
    <h3 className="mt-2 font-bold">{car.name}</h3>
    <p className="text-xs text-muted">{car.trim}</p>
    <p className="mt-2 text-lg font-bold">от {car.perDay} ₽/день</p>
    <p className="text-xs text-muted">
      от {car.price.toLocaleString("ru-RU")} ₽
    </p>
    <ul className="my-3 space-y-1.5 text-xs text-muted">
      {car.perks.map((p) => (
        <li key={p} className="flex gap-2">
          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
          {p}
        </li>
      ))}
    </ul>
    <div className="grid grid-cols-2 gap-2">
      <Button variant="dark">Подробнее</Button>
      <Button>Оставить заявку</Button>
    </div>
    {car.sold && (
      <div className="absolute inset-0 grid place-items-center rounded-2xl bg-slate-700/60 font-bold text-white">
        Автомобиль продан
      </div>
    )}
  </motion.article>
);
