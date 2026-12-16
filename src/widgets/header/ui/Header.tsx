// src/widgets/header/ui/Header.tsx
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "@/shared/assets";
import { ROUTES, brandPath } from "@/shared/config/routes";
import { useAuth } from "@/features/auth";
import { useFavorites } from "@/features/favorites";
import { Button } from "@/shared/ui/Button";
import { useT } from "@/shared/i18n";
import { LangSwitch } from "@/features/lang-switch";
import { ThemeToggle } from "@/features/theme-toggle";
import { cn } from "@/shared/lib/cn";
import { MegaMenu, type MenuKey } from "./MegaMenu";
import { SearchPanel } from "./SearchPanel";

const nav: { key?: MenuKey; to: string; label: string }[] = [
  { key: "catalog", to: ROUTES.catalog, label: "Каталог авто" },
  { to: ROUTES.used, label: "Авто с пробегом" },
  { key: "credit", to: ROUTES.credit, label: "Кредит и рассрочка" },
  { key: "offers", to: brandPath("toyota"), label: "Спецпредложения" },
  { to: ROUTES.taxi, label: "Такси в кредит" },
  { to: ROUTES.insurance, label: "Страхование" },
];

const mobileExtra = [
  { to: ROUTES.selectNew, label: "Подбор авто" },
  { to: ROUTES.collections, label: "Наши подборки" },
  { to: ROUTES.compare, label: "Сравнение" },
  { to: ROUTES.techcenter, label: "Техцентр" },
  { to: ROUTES.reviews, label: "Отзывы" },
  { to: ROUTES.blog, label: "Блог" },
  { to: ROUTES.about, label: "О компании" },
  { to: ROUTES.contacts, label: "Контакты" },
];

const PHONE = "+7 (800) 551-94-31";

export const Header = () => {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<MenuKey | null>(null);
  const [search, setSearch] = useState(false);
  const { pathname } = useLocation();
  const phone = useAuth((s) => s.phone);
  const logout = useAuth((s) => s.logout);
  const favCount = useFavorites((s) => s.ids.length);

  // Закрываем меню при смене страницы (без useEffect, чтобы не ругался eslint)
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
    setMenu(null);
    setSearch(false);
  }

  return (
    <header
      className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur"
      onMouseLeave={() => setMenu(null)}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center gap-4 px-4">
        <button className="xl:hidden" aria-label={t("Меню")} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span className="block h-0.5 w-6 bg-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
          <span className="mt-1.5 block h-0.5 w-6 bg-ink" />
        </button>

        <Link to={ROUTES.home} className="flex items-center gap-2">
          <img src={img.logo} alt="ABC AUTO" className="h-8 w-auto" />
          <span className="text-sm font-extrabold leading-none">ABC AUTO</span>
        </Link>

        <nav className="ml-6 hidden items-center gap-5 xl:flex">
          {nav.map((n) => (
            <NavLink
              key={n.label}
              to={n.to}
              onMouseEnter={() => setMenu(n.key ?? null)}
              className={({ isActive }) =>
                cn("whitespace-nowrap text-sm font-medium transition hover:text-brand", isActive && "text-brand")
              }
            >
              {t(n.label)}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <a href="tel:+78005519431" className="hidden text-sm font-bold 2xl:block">{PHONE}</a>

          <button aria-label={t("Поиск")} onClick={() => setSearch((v) => !v)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <Link to={ROUTES.favorites} aria-label={t("Избранное")} className="relative">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#d6191e" strokeWidth="2">
              <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />
            </svg>
            {favCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-brand px-1 text-[10px] font-bold text-white">
                {favCount}
              </span>
            )}
          </Link>

          <LangSwitch />
          <ThemeToggle />

          {phone ? (
            <Button variant="ghost" onClick={logout} className="h-9 px-3">{t("Выйти")}</Button>
          ) : (
            <Link to={ROUTES.login}><Button className="h-9 px-4">{t("Войти")}</Button></Link>
          )}
        </div>
      </div>

      <AnimatePresence>{menu && <MegaMenu key={menu} kind={menu} onClose={() => setMenu(null)} />}</AnimatePresence>
      <AnimatePresence>{search && <SearchPanel onClose={() => setSearch(false)} />}</AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line bg-white xl:hidden"
          >
            <div className="flex max-h-[75vh] flex-col overflow-y-auto px-4 py-2">
              {[...nav, ...mobileExtra].map((n) => (
                <Link key={n.label} to={n.to} className="border-b border-line py-3 text-sm font-medium">
                  {t(n.label)}
                </Link>
              ))}
              <a href="tel:+78005519431" className="py-3 text-sm font-bold text-brand">{PHONE}</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
