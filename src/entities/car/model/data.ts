import { img } from "@/shared/assets";
import type { Car } from "./types";

export const cars: Car[] = [
  { id: "1", brand: "Skoda", name: "Skoda Octavia", trim: "1.6 MPI MT Active", price: 1615000, credit: 11000, image: img.blackSkoda, tags: ["В наличии", "ПТС"] },
  { id: "2", brand: "Skoda", name: "Skoda Octavia", trim: "1.6 MPI MT Active", price: 1615000, credit: 11000, image: img.nordoSkoda, tags: ["Трейд-ин"] },
  { id: "3", brand: "Toyota", name: "Toyota Camry", trim: "2.0 AT Стандарт", price: 1915000, credit: 14500, image: img.blackCamry, tags: ["Хит"] },
  { id: "4", brand: "Toyota", name: "Toyota RAV4", trim: "2.0 CVT Classic", price: 2290000, credit: 17800, image: img.rav4, tags: ["В наличии"] },
  { id: "5", brand: "Toyota", name: "Toyota Corolla", trim: "1.6 MT Стандарт", price: 980000, credit: 8900, image: img.corolla6, tags: ["От 980 000 ₽"] },
  { id: "6", brand: "Kia", name: "Kia Rio", trim: "1.6 AT Comfort", price: 1190000, credit: 9800, image: img.rio, tags: ["В наличии"] },
  { id: "7", brand: "Skoda", name: "Skoda Kodiaq", trim: "2.0 TSI AT Style", price: 2490000, credit: 19200, image: img.jeepSkoda, tags: ["Новинка"] },
  { id: "8", brand: "Hyundai", name: "Hyundai Creta", trim: "1.6 AT Comfort", price: 1650000, credit: 12700, image: img.jeepHyundai, tags: ["В наличии"] },
  { id: "9", brand: "Hyundai", name: "Hyundai Starex", trim: "2.5 AT Prestige", price: 2100000, credit: 16100, image: img.starex, tags: ["Хит"], fit: "cover" },
  { id: "10", brand: "Kia", name: "Kia Rio X-Line", trim: "1.6 AT Luxe", price: 1390000, credit: 10700, image: img.kiaRio1, tags: ["Трейд-ин"] },
  { id: "11", brand: "Kia", name: "Kia Rio", trim: "1.6 MT Classic", price: 1250000, credit: 9600, image: img.redKia, tags: ["ПТС"] },
  { id: "12", brand: "Toyota", name: "Toyota Prius", trim: "1.8 Hybrid", price: 1950000, credit: 14900, image: img.prius, tags: ["Гибрид"] },
  { id: "13", brand: "Toyota", name: "Toyota Land Cruiser", trim: "4.5 D AT Prestige", price: 5200000, credit: 39800, image: img.landCruiser, tags: ["Премиум"], fit: "cover" },
  { id: "14", brand: "Volkswagen", name: "Volkswagen Polo", trim: "1.6 MPI AT Comfortline", price: 1090000, credit: 8400, image: img.volkswagen, tags: ["В наличии"], fit: "cover" },
  { id: "15", brand: "Volkswagen", name: "Volkswagen Polo", trim: "1.6 MPI AT Highline", price: 1190000, credit: 9100, image: img.redVolk, tags: ["Трейд-ин"], fit: "cover" },
  { id: "16", brand: "Nissan", name: "Nissan Qashqai", trim: "2.0 CVT SE", price: 1870000, credit: 14300, image: img.nissan, tags: ["В наличии"], fit: "cover" },
  { id: "17", brand: "Lada", name: "Lada Vesta", trim: "1.6 MT Comfort", price: 790000, credit: 6100, image: img.ladaSedan, tags: ["Выгода 50 000 ₽"], fit: "cover" },
];

export const brands = [...new Set(cars.map((c) => c.brand))];
