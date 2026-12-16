import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { useT } from "@/shared/i18n";

export const Section = ({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) => {
  const { t } = useT();
  return (
  <section className="mx-auto w-full max-w-[1200px] px-4 py-8 md:py-12">
    <Reveal>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="relative pb-2 text-xl font-bold md:text-3xl">
          {t(title)}
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="absolute bottom-0 left-0 h-1 w-12 origin-left rounded bg-brand"
          />
        </h2>
        {action}
      </div>
      {children}
    </Reveal>
  </section>
  );
};
