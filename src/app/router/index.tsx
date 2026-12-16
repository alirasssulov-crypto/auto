// src/app/router/index.tsx
import type { ComponentType } from "react";
import { createBrowserRouter, type RouteObject } from "react-router-dom";
import { MainLayout } from "@/app/layouts/MainLayout";
import { ROUTES } from "@/shared/config/routes";
import { PageLoader } from "@/shared/ui/PageLoader";
import { RouteError } from "@/shared/ui/RouteError";

/** Страница подгружается отдельным файлом только при первом заходе на неё. */
const page = <K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K, title: string): RouteObject => ({
  lazy: async () => ({ Component: (await load())[name] }),
  handle: { title },
});

const select = (kind: "new" | "used", title: string): RouteObject => ({
  lazy: async () => {
    const { SelectPage } = await import("@/pages/select");
    return { Component: () => <SelectPage kind={kind} /> };
  },
  handle: { title },
});

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    hydrateFallbackElement: <PageLoader />,
    children: [
      {
        errorElement: <RouteError />,
        children: [
          { path: ROUTES.home, ...page(() => import("@/pages/home"), "HomePage", "Главная") },
          { path: ROUTES.catalog, ...page(() => import("@/pages/catalog"), "CatalogPage", "Каталог") },
          { path: ROUTES.brand, ...page(() => import("@/pages/brand"), "BrandPage", "Марка") },
          { path: ROUTES.model, ...page(() => import("@/pages/model"), "ModelPage", "Модель") },
          { path: ROUTES.modelCredit, ...page(() => import("@/pages/model-credit"), "ModelCreditPage", "Модель в кредит") },
          { path: ROUTES.used, ...page(() => import("@/pages/used"), "UsedPage", "Авто с пробегом") },
          { path: ROUTES.usedCar, ...page(() => import("@/pages/used-car"), "UsedCarPage", "Автомобиль с пробегом") },
          { path: ROUTES.credit, ...page(() => import("@/pages/credit"), "CreditPage", "Кредит") },
          { path: ROUTES.program, ...page(() => import("@/pages/program"), "ProgramPage", "Программа") },
          { path: ROUTES.taxi, ...page(() => import("@/pages/taxi"), "TaxiPage", "Авто для такси") },
          { path: ROUTES.insurance, ...page(() => import("@/pages/insurance"), "InsurancePage", "Страхование") },
          { path: ROUTES.favorites, ...page(() => import("@/pages/favorites"), "FavoritesPage", "Избранное") },
          { path: ROUTES.login, ...page(() => import("@/pages/login"), "LoginPage", "Вход") },
          { path: ROUTES.about, ...page(() => import("@/pages/about"), "AboutPage", "О компании") },
          { path: ROUTES.techcenter, ...page(() => import("@/pages/techcenter"), "TechcenterPage", "Техцентр") },
          { path: ROUTES.reviews, ...page(() => import("@/pages/reviews"), "ReviewsPage", "Отзывы") },
          { path: ROUTES.contacts, ...page(() => import("@/pages/contacts"), "ContactsPage", "Контакты") },
          { path: ROUTES.selectNew, ...select("new", "Подбор нового авто") },
          { path: ROUTES.selectUsed, ...select("used", "Подбор авто с пробегом") },
          { path: ROUTES.collections, ...page(() => import("@/pages/collections"), "CollectionsPage", "Подборки") },
          { path: ROUTES.collection, ...page(() => import("@/pages/collection"), "CollectionPage", "Подборка") },
          { path: ROUTES.compare, ...page(() => import("@/pages/compare"), "ComparePage", "Сравнение") },
          { path: ROUTES.blog, ...page(() => import("@/pages/blog"), "BlogPage", "Блог") },
          { path: ROUTES.article, ...page(() => import("@/pages/article"), "ArticlePage", "Статья") },
          { path: "*", ...page(() => import("@/pages/not-found"), "NotFoundPage", "Страница не найдена") },
        ],
      },
    ],
  },
]);
