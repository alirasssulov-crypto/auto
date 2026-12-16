import { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import { useTheme } from "@/features/theme-toggle";
import { useLang } from "@/shared/i18n";
import { router } from "../router";

export const AppProviders = () => {
  const theme = useTheme((s) => s.theme);
  const lang = useLang((s) => s.lang);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    document.documentElement.lang = lang === "tj" ? "tg" : lang;
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
};
