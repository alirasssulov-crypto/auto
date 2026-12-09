// src/app/layouts/MainLayout.tsx
import { Outlet, ScrollRestoration } from "react-router-dom";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { ModalHost } from "@/features/modal";

export const MainLayout = () => (
  <div className="flex min-h-screen flex-col">
    <Header />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
    <ModalHost />
    <ScrollRestoration />
  </div>
);
