import {  ScrollRestoration, useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/widgets/header";
import { Footer } from "@/widgets/footer";
import { ModalHost } from "@/features/modal";
import { ScrollProgress } from "@/shared/ui/ScrollProgress";
import { useRouteTitle } from "./useRouteTitle";

export const MainLayout = () => {
  useRouteTitle();
  const outlet = useOutlet();
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollProgress />
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="flex-1"
        >
          {outlet}
        </motion.main>
      </AnimatePresence>
      <Footer />
      <ModalHost />
      <ScrollRestoration />
    </div>
  );
};
