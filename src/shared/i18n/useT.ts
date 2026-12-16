import { dictionary } from "./dictionary";
import { useLang, type Lang } from "./store";

export type Vars = Record<string, string | number>;

/** Переводит русскую фразу. Если перевода нет, возвращает её как есть. В тексте можно использовать {имя}. */
export const translate = (lang: Lang, text: string, vars?: Vars) => {
  let s = lang === "ru" ? text : (dictionary[lang][text] ?? text);
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
};

export const useT = () => {
  const lang = useLang((s) => s.lang);
  return { lang, t: (text: string, vars?: Vars) => translate(lang, text, vars) };
};
