import { motion } from "framer-motion";
import type { TaxiCar } from "../model/data";
import { FavoriteButton } from "@/features/favorites";
import { useModal } from "@/features/modal";
import { Button } from "@/shared/ui/Button";

export const TaxiCard = ({ car }: { car: TaxiCar }) => {
  const open = useModal((s) => s.open);

  const payload = {
    title: `${car.name} ${car.trim}`,
    image: car.image,
    price: `от ${car.perDay} ₽/день`,
    lines: [...car.perks, `Стоимость авто от ${car.price.toLocaleString("ru-RU")} ₽`],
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
      <p className="mt-2 text-lg font-bold">от {car.perDay} ₽/день</p>
      <p className="text-xs text-muted">от {car.price.toLocaleString("ru-RU")} ₽</p>

      <ul className="my-3 space-y-1.5 text-xs text-muted">
        {car.perks.map((p) => (
          <li key={p} className="flex gap-2"><span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />{p}</li>
        ))}
      </ul>

      <div className="grid grid-cols-2 gap-2">
        <Button variant="dark" disabled={car.sold} onClick={() => open("details", payload)}>Подробнее</Button>
        <Button disabled={car.sold} onClick={() => open("offer", payload)}>Оставить заявку</Button>
      </div>

      {car.sold && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-slate-700/60 text-center font-bold text-white backdrop-blur-[1px]">
          Автомобиль продан
        </div>
      )}
    </motion.article>
  );
};
