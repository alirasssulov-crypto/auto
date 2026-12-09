import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { programPath } from "@/shared/config/routes";
import { Section } from "@/shared/ui/Section";
import { programs } from "@/pages/program/model/programs";
import { CompetitorBanner } from "@/widgets/competitor-banner";
import { Trust } from "@/widgets/trust";
import { Reviews } from "@/widgets/reviews";

export const CreditPage = () => (
  <>
    <Section title="Кредит и рассрочка">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {programs.map((p) => (
          <motion.div key={p.slug} whileHover={{ y: -4 }}>
            <Link
              to={programPath(p.slug)}
              className="group block overflow-hidden rounded-2xl border border-line bg-white"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded bg-brand px-2 py-0.5 text-xs font-bold text-white">
                  {p.badge}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold group-hover:text-brand">{p.title}</h3>
                <p className="mt-1 text-sm text-muted">{p.short}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
    <CompetitorBanner />
    <Trust />
    <Reviews />
  </>
);
