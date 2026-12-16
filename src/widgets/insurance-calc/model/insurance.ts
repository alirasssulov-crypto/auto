export const rub = (n: number) => Math.round(n).toLocaleString("ru-RU") + " ₽";

/*
 * ВАЖНО: расчёт ориентировочный. Базовый тариф и коэффициенты ниже — упрощённые.
 * Точную цену подтверждает страховая компания: замените значения данными партнёров или подключите их API.
 */

// ---------- ОСАГО ----------
export const OSAGO_BASE = 4000;

export const regions = [
  { id: "msk", label: "Москва и область", k: 1.99 },
  { id: "spb", label: "Санкт-Петербург", k: 1.72 },
  { id: "city", label: "Крупный город", k: 1.4 },
  { id: "other", label: "Другой регион", k: 1.0 },
] as const;

/** Коэффициент мощности двигателя (л.с.) */
export const powerK = (hp: number) =>
  hp <= 50 ? 0.6 : hp <= 70 ? 1.0 : hp <= 100 ? 1.1 : hp <= 120 ? 1.2 : hp <= 150 ? 1.4 : 1.6;

/** Скидка за безаварийную езду: индекс = число лет без аварий (0–10) */
export const kbmByYears = [1.0, 0.95, 0.9, 0.85, 0.8, 0.75, 0.7, 0.65, 0.6, 0.55, 0.5];
export const KBM_AFTER_ACCIDENT = 1.55;

/** Возраст и стаж */
export const experienceK = (age: number, exp: number) =>
  age <= 22 && exp <= 2 ? 1.93 : age <= 22 || exp <= 2 ? 1.04 : 1;

/** Сезонное использование: срок полиса в месяцах */
export const seasonK = (months: number) => ({ 3: 0.5, 4: 0.6, 5: 0.65, 6: 0.7, 7: 0.8, 8: 0.9 } as Record<number, number>)[months] ?? 1;

export type OsagoInput = {
  regionId: (typeof regions)[number]["id"];
  power: number;
  safeYears: number;
  accident: boolean;
  age: number;
  exp: number;
  unlimited: boolean;
  months: number;
};

export const calcOsago = (i: OsagoInput) => {
  const kt = regions.find((r) => r.id === i.regionId)?.k ?? 1;
  const km = powerK(i.power);
  const kbm = i.accident ? KBM_AFTER_ACCIDENT : kbmByYears[Math.min(i.safeYears, 10)];
  const kvs = experienceK(i.age, i.exp);
  const ko = i.unlimited ? 1.99 : 1;
  const ks = seasonK(i.months);
  return {
    total: OSAGO_BASE * kt * km * kbm * kvs * ko * ks,
    parts: [
      ["Базовый тариф", rub(OSAGO_BASE)],
      ["Регион", `× ${kt}`],
      ["Мощность двигателя", `× ${km}`],
      ["Безаварийность", `× ${kbm}`],
      ["Возраст и стаж", `× ${kvs}`],
      ["Круг водителей", `× ${ko}`],
      ["Срок использования", `× ${ks}`],
    ] as [string, string][],
  };
};

// ---------- КАСКО ----------
export const kaskoTariffs = [
  { id: "basic", label: "Доступное", rate: 4.5, hint: "Угон и ущерб" },
  { id: "optimal", label: "Оптимальное", rate: 6.5, hint: "+ стёкла и эвакуатор" },
  { id: "full", label: "Полное", rate: 8.5, hint: "Ремонт у дилера" },
] as const;

export const franchises = [
  { v: 0, k: 1.15, label: "Без франшизы" },
  { v: 15000, k: 1.0, label: "15 000 ₽" },
  { v: 30000, k: 0.9, label: "30 000 ₽" },
] as const;

export type KaskoInput = { price: number; tariffId: (typeof kaskoTariffs)[number]["id"]; franchise: number; age: number; exp: number; carAge: number };

export const calcKasko = (i: KaskoInput) => {
  const rate = kaskoTariffs.find((t) => t.id === i.tariffId)?.rate ?? 6.5;
  const fk = franchises.find((f) => f.v === i.franchise)?.k ?? 1;
  const driver = i.age <= 25 || i.exp <= 2 ? 1.35 : 1;
  const old = i.carAge > 5 ? 1.1 : 1;
  const total = ((i.price * rate) / 100) * fk * driver * old;
  return {
    total,
    monthly: total / 12,
    parts: [
      ["Стоимость авто", rub(i.price)],
      ["Ставка тарифа в год", `${rate}%`],
      ["Франшиза", `× ${fk}`],
      ["Возраст и стаж водителя", `× ${driver}`],
      ["Возраст автомобиля", `× ${old}`],
    ] as [string, string][],
  };
};
