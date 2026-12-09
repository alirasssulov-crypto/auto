// src/app/router/index.tsx
import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "@/app/layouts/MainLayout";
import { HomePage } from "@/pages/home";
import { CatalogPage } from "@/pages/catalog";
import { BrandPage } from "@/pages/brand";
import { ModelPage } from "@/pages/model";
import { ModelCreditPage } from "@/pages/model-credit";
import { UsedPage } from "@/pages/used";
import { UsedCarPage } from "@/pages/used-car";
import { CreditPage } from "@/pages/credit";
import { ProgramPage } from "@/pages/program";
import { TaxiPage } from "@/pages/taxi";
import { InsurancePage } from "@/pages/insurance";
import { FavoritesPage } from "@/pages/favorites";
import { LoginPage } from "@/pages/login";
import { AboutPage } from "@/pages/about";
import { TechcenterPage } from "@/pages/techcenter";
import { ReviewsPage } from "@/pages/reviews";
import { ContactsPage } from "@/pages/contacts";
import { SelectPage } from "@/pages/select";
import { CollectionsPage } from "@/pages/collections";
import { CollectionPage } from "@/pages/collection";
import { ComparePage } from "@/pages/compare";
import { BlogPage } from "@/pages/blog";
import { ArticlePage } from "@/pages/article";
import { NotFoundPage } from "@/pages/not-found";
import { ROUTES } from "@/shared/config/routes";

export const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: ROUTES.home, element: <HomePage /> },
      { path: ROUTES.catalog, element: <CatalogPage /> },
      { path: ROUTES.brand, element: <BrandPage /> },
      { path: ROUTES.model, element: <ModelPage /> },
      { path: ROUTES.modelCredit, element: <ModelCreditPage /> },
      { path: ROUTES.used, element: <UsedPage /> },
      { path: ROUTES.usedCar, element: <UsedCarPage /> },
      { path: ROUTES.credit, element: <CreditPage /> },
      { path: ROUTES.program, element: <ProgramPage /> },
      { path: ROUTES.taxi, element: <TaxiPage /> },
      { path: ROUTES.insurance, element: <InsurancePage /> },
      { path: ROUTES.favorites, element: <FavoritesPage /> },
      { path: ROUTES.login, element: <LoginPage /> },
      { path: ROUTES.about, element: <AboutPage /> },
      { path: ROUTES.techcenter, element: <TechcenterPage /> },
      { path: ROUTES.reviews, element: <ReviewsPage /> },
      { path: ROUTES.contacts, element: <ContactsPage /> },
      { path: ROUTES.selectNew, element: <SelectPage kind="new" /> },
      { path: ROUTES.selectUsed, element: <SelectPage kind="used" /> },
      { path: ROUTES.collections, element: <CollectionsPage /> },
      { path: ROUTES.collection, element: <CollectionPage /> },
      { path: ROUTES.compare, element: <ComparePage /> },
      { path: ROUTES.blog, element: <BlogPage /> },
      { path: ROUTES.article, element: <ArticlePage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
