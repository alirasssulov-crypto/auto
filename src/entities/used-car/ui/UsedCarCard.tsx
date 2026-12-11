import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { UsedCar } from "../model/data";
import { usedCarPath } from "@/shared/config/routes";
import { FavoriteButton } from "@/features/favorites";
import { useModal } from "@/features/modal";
import { Button } from "@/shared/ui/Button";

const rub = (n: number) => n.toLocaleString("ru-RU") + " ₽";

export const UsedCarCard = ({ car }: { car: UsedCar }) => {
  const open = useModal((s) => s.open);

  return (
    <motion.article
      whileHover={{ y: car.sold ? 0 : -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <FavoriteButton id={`used:${car.id}`} className="absolute right-3 top-3 z-10" />
      <div className="aspect-[4/3] overflow-hidden">
        <img src={car.image} alt={car.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
      </div>
      <div className="p-4">
        <h3 className="font-bold">{car.name} {car.year}</h3>
        <p className="mt-1 text-xs text-muted">{car.engine} · {car.gearbox} · {car.mileage.toLocaleString("ru-RU")} км</p>
        <p className="mt-3 text-lg font-bold">от {rub(car.price)}</p>
        <p className="mb-3 text-xs text-muted">Кредит от {rub(car.credit)}/мес</p>
        <div className="grid grid-cols-2 gap-2">
          <Button
            disabled={car.sold}
            onClick={() => open("book", { title: `${car.name} ${car.year}`, price: rub(car.price) })}
          >
            Купить
          </Button>
          <Link to={usedCarPath(car.id)}>
            <Button variant="dark" className="w-full">Подробнее</Button>
          </Link>
        </div>
      </div>
      {car.sold && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-700/60 text-lg font-bold text-white backdrop-blur-[1px]">
          Автомобиль продан
        </div>
      )}
    </motion.article>
  );
};
