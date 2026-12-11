import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { brandLogos } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { Stagger, StaggerItem } from "@/shared/ui/Reveal";
import { ROUTES } from "@/shared/config/routes";

export const BrandPicker = ({ to = ROUTES.catalog }: { to?: string }) => (
  <Section title="Быстрый подбор авто">
    <Stagger className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-11">
      {brandLogos.map((b) => (
        <StaggerItem key={b.name}>
          <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.95 }}>
            <Link
              to={to}
              className="group flex flex-col items-center gap-1 rounded-xl border border-line bg-white p-2 text-[11px] font-medium transition hover:border-brand hover:shadow-md"
            >
              <img src={b.logo} alt={b.name} loading="lazy" className="h-9 w-9 object-contain transition group-hover:scale-125" />
              {b.name}
            </Link>
          </motion.div>
        </StaggerItem>
      ))}
    </Stagger>
  </Section>
);
