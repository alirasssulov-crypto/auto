export type Trim = {
  id: string;
  engine: "2.0 AT" | "2.5 AT";
  name: string;
  year: number;
  power: string;
  drive: string;
  price: number;
  credit: number;
};

export const camryTrims: Trim[] = [
  { id: "c1", engine: "2.0 AT", name: "Стандарт", year: 2020, power: "150 л.с.", drive: "Передний", price: 1915000, credit: 14500 },
  { id: "c2", engine: "2.0 AT", name: "Классик", year: 2020, power: "150 л.с.", drive: "Передний", price: 2050000, credit: 15600 },
  { id: "c3", engine: "2.0 AT", name: "Комфорт", year: 2020, power: "150 л.с.", drive: "Передний", price: 2190000, credit: 16700 },
  { id: "c4", engine: "2.5 AT", name: "Элеганс", year: 2020, power: "181 л.с.", drive: "Передний", price: 2450000, credit: 18900 },
  { id: "c5", engine: "2.5 AT", name: "Престиж", year: 2020, power: "181 л.с.", drive: "Передний", price: 2620000, credit: 20200 },
];

export const camryColors = [
  { id: "black", label: "Чёрный", hex: "#16171a" },
  { id: "white", label: "Белый", hex: "#f1f1f1" },
] as const;
