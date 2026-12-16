import { describe, expect, it } from "vitest";
import { annuity, calcCost, calcIncome, programs, rub } from "./calc";

describe("annuity", () => {
  it("при нулевой ставке делит долг поровну", () => {
    expect(annuity(120000, 0, 12)).toBe(10000);
  });
  it("считает платёж по ставке 12% на 84 месяца", () => {
    expect(annuity(221100, 12, 84)).toBeCloseTo(3903, 0);
  });
  it("возвращает 0, если долга или срока нет", () => {
    expect(annuity(0, 12, 12)).toBe(0);
    expect(annuity(1000, 12, 0)).toBe(0);
  });
});

describe("calcCost", () => {
  it("в рассрочке 0% переплаты нет", () => {
    const c = calcCost({ price: 221100, down: 0, months: 36, rate: 0 });
    expect(c.overpay).toBe(0);
    expect(c.total).toBeCloseTo(221100, 5);
    expect(c.monthly).toBeCloseTo(6141.67, 1);
  });
  it("взнос уменьшает платёж и учитывается в итоге", () => {
    const c = calcCost({ price: 221100, down: 100000, months: 60, rate: 12 });
    expect(c.body).toBe(121100);
    expect(c.total).toBeCloseTo(c.monthly * 60 + 100000, 5);
    expect(c.overpay).toBeGreaterThan(0);
  });
  it("взнос больше цены не даёт отрицательный платёж", () => {
    expect(calcCost({ price: 100000, down: 150000, months: 12, rate: 12 }).monthly).toBe(0);
  });
  it("у каждой программы срок и ставка в разумных пределах", () => {
    for (const p of programs) {
      expect(p.rate).toBeGreaterThanOrEqual(0);
      expect(p.maxMonths).toBeGreaterThanOrEqual(6);
    }
  });
});

describe("calcIncome", () => {
  const base = { revenue: 4500, fuel: 900, commission: 15, days: 30, payment: 2460, down: 0 };
  it("совпадает с примером на странице такси: 2 843 ₽ в день", () => {
    const i = calcIncome(base);
    expect(i.net).toBe(85290);
    expect(Math.round(i.perDay)).toBe(2843);
  });
  it("окупаемость взноса считается в месяцах", () => {
    expect(calcIncome({ ...base, down: 100000 }).payback).toBeCloseTo(1.17, 2);
    expect(calcIncome(base).payback).toBeNull();
  });
  it("если платёж больше дохода, чистый доход отрицательный и окупаемости нет", () => {
    const i = calcIncome({ ...base, payment: 200000, down: 50000 });
    expect(i.net).toBeLessThan(0);
    expect(i.payback).toBeNull();
  });
});

describe("rub", () => {
  it("округляет и добавляет знак рубля", () => {
    expect(rub(1234.6).replace(/\s/g, " ")).toBe("1 235 ₽");
  });
});
