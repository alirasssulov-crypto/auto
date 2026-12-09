import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { UsedCar } from "../model/data";
import { usedCarPath } from "@/shared/config/routes";
import { FavoriteButton } from "@/features/favorites";
import { Button } from "@/shared/ui/Button";

const rub = (n: number) => n.toLocaleString("ru-RU") + " ₽";

export const UsedCarCard = ({ car }: { car: UsedCar }) => (
  <motion.article whileHover={{ y: -4 }} className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
    <FavoriteButton id={`used:${car.id}`} className="absolute right-3 top-3 z-10" />
    <img src={car.image} alt={car.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
    <div className="p-4">
      <h3 className="font-bold">{car.name} {car.year}</h3>
      <p className="mt-1 text-xs text-muted">{car.engine} · {car.gearbox} · {car.mileage.toLocaleString("ru-RU")} км</p>
      <p className="mt-3 text-lg font-bold">от {rub(car.price)}</p>
      <p className="mb-3 text-xs text-muted">Кредит от {rub(car.credit)}/мес</p>
      <div className="grid grid-cols-2 gap-2">
        <Button>Купить</Button>
        <Link to={usedCarPath(car.id)}><Button variant="dark" className="w-full">Подробнее</Button></Link>
      </div>
    </div>
    {car.sold && (
      <div className="absolute inset-0 grid place-items-center bg-slate-700/60 text-lg font-bold text-white backdrop-blur-[1px]">
        Автомобиль продан
      </div>
    )}
  </motion.article>
);
