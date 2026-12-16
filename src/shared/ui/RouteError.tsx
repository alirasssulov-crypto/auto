import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";
import { Button } from "@/shared/ui/Button";
import { useT } from "@/shared/i18n";

/** Показывается вместо страницы, если при её загрузке или отрисовке случилась ошибка. Шапка и подвал остаются. */
export const RouteError = () => {
  const error = useRouteError();
  const { t } = useT();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : t("Неизвестная ошибка");

  return (
    <section role="alert" className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-extrabold">{t("Что-то пошло не так")}</h1>
      <p className="mt-3 text-muted">{t("Страница не загрузилась. Попробуйте обновить её или вернуться на главную.")}</p>
      {import.meta.env.DEV && <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-100 p-3 text-left text-xs">{message}</pre>}
      <div className="mt-6 flex justify-center gap-3">
        <Button onClick={() => window.location.reload()}>{t("Обновить")}</Button>
        <Link to="/"><Button variant="dark">{t("На главную")}</Button></Link>
      </div>
    </section>
  );
};
