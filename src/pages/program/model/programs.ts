import { img } from "@/shared/assets";

export type Program = {
  slug: string; title: string; short: string; badge: string; tone: "blue" | "yellow" | "dark" | "red";
  image: string; bullets: string[]; stats: { value: string; text: string }[];
};

const stats = (a: string, b: string, c: string, d: string) => [
  { value: a, text: "первоначальный взнос" }, { value: b, text: "ставка по кредиту" },
  { value: c, text: "решение по заявке" }, { value: d, text: "одобрение" },
];

export const programs: Program[] = [
  { slug: "express", title: "Экспресс-кредит", short: "Решение за 15 минут", badge: "от 1,9%", tone: "blue", image: img.fatherWithKid,
    bullets: ["Без подтверждения дохода", "Решение за 15 минут", "Выдача автомобиля в день обращения"], stats: stats("0%", "1,9%", "15 мин", "95%") },
  { slug: "family", title: "Семейный автомобиль", short: "Скидка до 10% для семей", badge: "от 1,9% · −10%", tone: "blue", image: img.travelCar,
    bullets: ["Для семей с детьми", "Господдержка до 10%", "Без переплаты по программе"], stats: stats("0%", "1,9%", "20 мин", "90%") },
  { slug: "first-car", title: "Первый автомобиль", short: "Льготный кредит для первой покупки", badge: "от 1,9% · −10%", tone: "yellow", image: img.firstCar,
    bullets: ["Для тех, кто покупает авто впервые", "Господдержка до 10%", "Страховка в подарок"], stats: stats("0%", "1,9%", "20 мин", "92%") },
  { slug: "trade-in", title: "Госпрограмма Trade-in", short: "Выгода до 10% при обмене", badge: "−10%", tone: "red", image: img.kiaRio,
    bullets: ["Оценка вашего авто за 15 минут", "Скидка до 10% от стоимости", "Выкупаем в любом состоянии"], stats: stats("0%", "1,9%", "15 мин", "98%") },
  { slug: "medics", title: "Работникам медицины", short: "Особые условия для медиков", badge: "от 1,9% · −10%", tone: "blue", image: img.med,
    bullets: ["Специальные цены на авто", "Льготный кредит", "Персональный менеджер"], stats: stats("0%", "1,9%", "20 мин", "95%") },
  { slug: "installment", title: "Рассрочка", short: "Без процентов и переплат", badge: "0%", tone: "dark", image: img.paraInCar,
    bullets: ["Рассрочка до 36 месяцев", "Без первоначального взноса", "Без скрытых комиссий"], stats: stats("0%", "0%", "20 мин", "90%") },
  { slug: "utilization", title: "Утилизация авто", short: "Скидка за сдачу старого авто", badge: "от 1,9%", tone: "dark", image: img.utilite,
    bullets: ["Скидка до 100 000 ₽", "Бесплатный вывоз вашего авто", "Оформим все документы"], stats: stats("0%", "1,9%", "30 мин", "90%") },
];

export const conditions = [
  "Возраст заёмщика от 21 до 65 лет",
  "Гражданство РФ и постоянная регистрация",
  "Стаж на последнем месте от 3 месяцев",
  "Срок кредита до 7 лет",
];
export const documents = ["Паспорт гражданина РФ", "Водительское удостоверение", "СНИЛС или ИНН", "Справка о доходах (по желанию)"];
