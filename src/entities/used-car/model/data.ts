import { img } from "@/shared/assets";

export type UsedCar = {
  id: string; name: string; year: number; mileage: number; engine: string;
  gearbox: string; drive: string; price: number; credit: number; image: string; sold?: boolean;
};

const base = { name: "Toyota Camry", year: 2013, engine: "2.0 л / 150 л.с.", gearbox: "Автомат", drive: "Передний", price: 850000, credit: 12000 };

export const usedCars: UsedCar[] = [
  { ...base, id: "u1", mileage: 115000, image: img.camry4, sold: true },
  { ...base, id: "u2", mileage: 123456, image: img.camry4 },
  { ...base, id: "u3", mileage: 98000, price: 920000, credit: 13200, image: img.camry4 },
  { ...base, id: "u4", mileage: 134000, price: 790000, credit: 11200, image: img.camry4 },
  { ...base, id: "u5", mileage: 101000, image: img.camry4 },
  { ...base, id: "u6", mileage: 87000, price: 980000, credit: 14000, image: img.camry4 },
];
