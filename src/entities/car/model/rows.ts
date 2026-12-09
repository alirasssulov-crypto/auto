import { img } from "@/shared/assets";

export type CarRowData = {
  id: string; brand: string; name: string; trim: string;
  price: number; credit: number; image: string; specs: [string, string][];
};

const base = [
  { brand: "Toyota", name: "Toyota Corolla", trim: "1.6 MT Стандарт", price: 980000, image: img.corolla6 },
  { brand: "Toyota", name: "Toyota Corolla", trim: "1.6 CVT Комфорт", price: 1150000, image: img.whiteCorolla },
  { brand: "Toyota", name: "Toyota Corolla", trim: "1.8 CVT Престиж", price: 1390000, image: img.redCorolla },
  { brand: "Skoda", name: "Skoda Octavia", trim: "1.6 MPI MT Active", price: 1615000, image: img.nordoSkoda },
  { brand: "Kia", name: "Kia Rio", trim: "1.6 AT Comfort", price: 1190000, image: img.kiaRio },
  { brand: "Toyota", name: "Toyota Corolla", trim: "1.8 CVT Элеганс", price: 1480000, image: img.corolla5 },
];

export const newRows: CarRowData[] = base.map((b, i) => ({
  ...b, id: `n${i}`, credit: Math.round(b.price / 110),
  specs: [["Двигатель", "1.6 л / 122 л.с."], ["КПП", "Автомат"], ["Привод", "Передний"]],
}));

export const usedRows: CarRowData[] = base.map((b, i) => {
  const price = Math.round((b.price * 0.6) / 1000) * 1000;
  return {
    ...b, id: `o${i}`, price, credit: Math.round(price / 110),
    specs: [["Двигатель", "1.6 л / 122 л.с."], ["КПП", "Автомат"], ["Пробег", `${60 + i * 12} 000 км`]],
  };
});
