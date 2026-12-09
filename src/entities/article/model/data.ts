import { img } from "@/shared/assets";

export type Article = { id: string; title: string; date: string; excerpt: string; image: string };

const images = [img.family1, img.redVolk, img.nissan, img.mazerrati, img.starex, img.ladaSedan];
const titles = [
  "Тест Skoda Karoq Scout: городской карлик или настоящий скаут?",
  "Как выбрать семейный автомобиль: 7 главных критериев",
  "Toyota Camry против Kia K5: что взять в 2021 году",
  "Авто с пробегом: на что смотреть при осмотре",
  "Кредит или рассрочка: что выгоднее при покупке авто",
  "Trade-in: как получить максимум за старый автомобиль",
];

export const articles: Article[] = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  title: titles[i % titles.length],
  date: `${10 + (i % 18)}.0${(i % 9) + 1}.2021`,
  excerpt: "Подробный разбор, сравнение характеристик и советы наших экспертов перед покупкой автомобиля.",
  image: images[i % images.length],
}));
// index.ts:  export { articles } from "./model/data";  export type { Article } from "./model/data";
