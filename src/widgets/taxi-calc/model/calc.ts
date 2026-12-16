export const rub = (n: number) => Math.round(n).toLocaleString("ru-RU") + " ₽";

export type ProgramId = "installment" | "gov" | "credit";

export type Program = {
  id: ProgramId;
  label: string;
  /** Годовая ставка, % */
  rate: number;
  /** Максимальный срок, мес. */
  maxMonths: number;
  hint: string;
};

/** Условия программ. Поменяйте на актуальные от банков-партнёров. */
export const programs: Program[] = [
  { id: "installment", label: "Рассрочка 0%", rate: 0, maxMonths: 36, hint: "Без переплаты" },
  { id: "gov", label: "Госпрограмма 1,9%", rate: 1.9, maxMonths: 84, hint: "Льготная ставка" },
  { id: "credit", label: "Кредит 12%", rate: 12, maxMonths: 84, hint: "Стандартная ставка" },
];

/** Средняя длина месяца в днях, чтобы перевести платёж в «рублей в день». */
const DAYS_IN_MONTH = 30.4;

/** Аннуитетный платёж: тело долга, ставка в % годовых, срок в месяцах. */
export const annuity = (body: number, ratePercent: number, months: number) => {
  if (body <= 0 || months <= 0) return 0;
  const r = ratePercent / 100 / 12;
  return r ? (body * r) / (1 - Math.pow(1 + r, -months)) : body / months;
};

export type CostInput = { price: number; down: number; months: number; rate: number };

export const calcCost = ({ price, down, months, rate }: CostInput) => {
  const body = Math.max(price - down, 0);
  const monthly = annuity(body, rate, months);
  const total = monthly * months + down;
  return {
    body,
    monthly,
    perDay: monthly / DAYS_IN_MONTH,
    total,
    overpay: Math.max(total - price, 0),
  };
};

export type IncomeInput = {
  /** Выручка за рабочий день */
  revenue: number;
  /** Топливо за рабочий день */
  fuel: number;
  /** Комиссия агрегатора, % */
  commission: number;
  /** Рабочих дней в месяц */
  days: number;
  /** Платёж по авто в месяц */
  payment: number;
  /** Первоначальный взнос */
  down: number;
};

export const calcIncome = ({ revenue, fuel, commission, days, payment, down }: IncomeInput) => {
  const gross = revenue * days;
  const fuelSum = fuel * days;
  const fee = (gross * commission) / 100;
  const net = gross - fuelSum - fee - payment;
  return {
    gross,
    fuelSum,
    fee,
    net,
    perDay: net / days,
    /** За сколько месяцев чистый доход вернёт первоначальный взнос */
    payback: net > 0 && down > 0 ? down / net : null,
    paymentShare: gross - fuelSum - fee > 0 ? (payment / (gross - fuelSum - fee)) * 100 : 100,
  };
};
