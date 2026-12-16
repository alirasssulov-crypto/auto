import { describe, expect, it } from "vitest";
import { calcKasko, calcOsago, experienceK, powerK, seasonK, type OsagoInput } from "./insurance";

const osagoBase: OsagoInput = {
  regionId: "city", power: 105, safeYears: 0, accident: false, age: 30, exp: 8, unlimited: false, months: 12,
};

describe("коэффициенты ОСАГО", () => {
  it("мощность: границы диапазонов", () => {
    expect(powerK(50)).toBe(0.6);
    expect(powerK(51)).toBe(1.0);
    expect(powerK(100)).toBe(1.1);
    expect(powerK(150)).toBe(1.4);
    expect(powerK(151)).toBe(1.6);
  });
  it("молодой и неопытный водитель платит больше всех", () => {
    expect(experienceK(20, 1)).toBe(1.93);
    expect(experienceK(30, 1)).toBe(1.04);
    expect(experienceK(30, 10)).toBe(1);
  });
  it("сезонный полис дешевле годового", () => {
    expect(seasonK(3)).toBe(0.5);
    expect(seasonK(12)).toBe(1);
  });
});

describe("calcOsago", () => {
  it("базовый случай: 4000 × 1.4 × 1.2 = 6720", () => {
    expect(calcOsago(osagoBase).total).toBeCloseTo(6720, 5);
  });
  it("безаварийные годы дают скидку", () => {
    expect(calcOsago({ ...osagoBase, safeYears: 10 }).total).toBeCloseTo(3360, 5);
  });
  it("авария заменяет скидку повышающим коэффициентом", () => {
    expect(calcOsago({ ...osagoBase, safeYears: 10, accident: true }).total).toBeCloseTo(6720 * 1.55, 5);
  });
  it("без ограничения водителей дороже", () => {
    expect(calcOsago({ ...osagoBase, unlimited: true }).total).toBeCloseTo(6720 * 1.99, 5);
  });
  it("за пределами 10 лет скидка не растёт", () => {
    expect(calcOsago({ ...osagoBase, safeYears: 99 }).total).toBe(calcOsago({ ...osagoBase, safeYears: 10 }).total);
  });
});

describe("calcKasko", () => {
  const base = { price: 1500000, tariffId: "optimal", franchise: 15000, age: 30, exp: 8, carAge: 2 } as const;
  it("оптимальный тариф: 6,5% от цены авто", () => {
    const k = calcKasko(base);
    expect(k.total).toBeCloseTo(97500, 5);
    expect(k.monthly).toBeCloseTo(97500 / 12, 5);
  });
  it("молодому водителю дороже на 35%", () => {
    expect(calcKasko({ ...base, age: 22 }).total).toBeCloseTo(97500 * 1.35, 5);
  });
  it("франшиза снижает цену, её отсутствие повышает", () => {
    expect(calcKasko({ ...base, franchise: 30000 }).total).toBeLessThan(calcKasko(base).total);
    expect(calcKasko({ ...base, franchise: 0 }).total).toBeGreaterThan(calcKasko(base).total);
  });
});
