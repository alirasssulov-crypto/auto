import { describe, expect, it } from "vitest";
import { dictionaryRows } from "./dictionary";
import { translate } from "./useT";

const placeholders = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join();

describe("словарь переводов", () => {
  it("у каждой фразы есть английский и таджикский перевод", () => {
    for (const [ru, en, tj] of dictionaryRows) {
      expect(en.trim(), ru).not.toBe("");
      expect(tj.trim(), ru).not.toBe("");
    }
  });
  it("нет повторяющихся русских фраз", () => {
    const keys = dictionaryRows.map((r) => r[0]);
    expect(new Set(keys).size).toBe(keys.length);
  });
  it("переменные {имя} одинаковы во всех языках", () => {
    for (const [ru, en, tj] of dictionaryRows) {
      expect(placeholders(en), ru).toBe(placeholders(ru));
      expect(placeholders(tj), ru).toBe(placeholders(ru));
    }
  });
});

describe("translate", () => {
  it("русский возвращает исходный текст, фраза без перевода остаётся русской", () => {
    expect(translate("ru", "Купить")).toBe("Купить");
    expect(translate("en", "Фраза, которой нет в словаре")).toBe("Фраза, которой нет в словаре");
  });
  it("подставляет переменные", () => {
    expect(translate("en", "Код отправлен на {phone}. Тестовый код: 1234", { phone: "+7 900" })).toBe("Code sent to +7 900. Test code: 1234");
  });
});

/** Все фразы, которые в коде переданы в t("…") буквально, должны быть в словаре. */
describe("покрытие словаря", () => {
  const sources = import.meta.glob("/src/**/*.tsx", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
  const known = new Set(dictionaryRows.map((r) => r[0]));

  it("каждая t(\"фраза\") из компонентов есть в словаре", () => {
    const missing: string[] = [];
    for (const [file, src] of Object.entries(sources)) {
      for (const m of src.matchAll(/\bt\("([^"\n]+)"/g)) if (!known.has(m[1])) missing.push(`${file}: ${m[1]}`);
    }
    expect(missing).toEqual([]);
  });
});
