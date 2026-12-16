import { useLang, useT } from "@/shared/i18n";

/** Одна кнопка: каждый клик меняет язык RU → EN → TJ, на кнопке видна текущая буква-код. */
export const LangSwitch = () => {
  const { lang, t } = useT();
  const next = useLang((s) => s.next);
  return (
    <button
      onClick={next}
      aria-label={t("Язык")}
      title={t("Язык")}
      className="grid h-9 w-9 place-items-center rounded-full border border-line text-xs font-bold tracking-wide transition hover:border-brand hover:text-brand"
    >
      {lang.toUpperCase()}
    </button>
  );
};
