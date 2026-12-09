import { img } from "@/shared/assets";

export type TaxiCar = { id: string; name: string; trim: string; perDay: number; price: number; image: string; perks: string[]; sold?: boolean };

const perks = ["Установка ГБО для экономии топлива", "Оклейка и брендирование такси", "Комплект резины в подарок", "Рассрочка 0%"];
const images = [img.taxi1, img.taxi2, img.taxi];

export const taxiCars: TaxiCar[] = Array.from({ length: 6 }, (_, i) => ({
  id: `t${i + 1}`,
  name: "Lada Granta Liftback New",
  trim: "1.6 MT Comfort",
  perDay: 82,
  price: 221100,
  image: images[i % images.length],
  perks,
  sold: i === 0,
}));
