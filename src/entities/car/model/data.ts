import { img } from "@/shared/assets";
import type { Car } from "./types";

export const cars: Car[] = [
  { id: "1", brand: "Skoda", name: "Skoda Octavia", trim: "1.6 MPI MT Active", price: 1615000, credit: 11000, image: img.blackSkoda, tags: ["В наличии", "ПТС"] },
  { id: "2", brand: "Skoda", name: "Skoda Octavia", trim: "1.6 MPI MT Active", price: 1615000, credit: 11000, image: img.nordoSkoda, tags: ["Трейд-ин"] },
  { id: "3", brand: "Toyota", name: "Toyota Camry", trim: "2.0 AT Стандарт", price: 1915000, credit: 14500, image: img.blackCamry, tags: ["Хит"] },
  { id: "4", brand: "Toyota", name: "Toyota RAV4", trim: "2.0 CVT Classic", price: 2290000, credit: 17800, image: img.rav4, tags: ["В наличии"] },
  { id: "5", brand: "Toyota", name: "Toyota Corolla", trim: "1.6 MT Стандарт", price: 980000, credit: 8900, image: img.corolla6, tags: ["От 980 000 ₽"] },
  { id: "6", brand: "Kia", name: "Kia Rio", trim: "1.6 AT Comfort", price: 1190000, credit: 9800, image: img.rio, tags: ["В наличии"] },
];

export const brands = [
  "Kia", "Hyundai", "Skoda", "Volkswagen", "Toyota", "Mazda", "Nissan", "Renault",
  "Ford", "Honda", "Chery", "Geely", "Haval", "Lada", "Opel", "Peugeot",
];
