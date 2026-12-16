import { useEffect } from "react";
import { useMatches } from "react-router-dom";

const SITE = "ABC AUTO";

/** Ставит заголовок вкладки из `handle.title` самого глубокого маршрута. */
export const useRouteTitle = () => {
  const title = [...useMatches()]
    .reverse()
    .map((m) => (m.handle as { title?: string } | undefined)?.title)
    .find(Boolean);

  useEffect(() => {
    document.title = title ? `${title} — ${SITE}` : `${SITE} — автосалон`;
  }, [title]);
};
