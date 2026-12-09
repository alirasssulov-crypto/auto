import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Section } from "@/shared/ui/Section";
import { collectionPath } from "@/shared/config/routes";
import { collections } from "@/entities/collection";

export const CollectionsPage = () => (
  <Section title="Наши подборки">
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {collections.map((c) => (
        <motion.div key={c.slug} whileHover={{ y: -4 }}>
          <Link to={collectionPath(c.slug)} className="group relative block overflow-hidden rounded-2xl">
            <img src={c.image} alt={c.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <p className="font-bold text-white">{c.title}</p>
              <span className="mt-1 inline-block rounded bg-brand px-2 py-0.5 text-xs text-white">Смотреть</span>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  </Section>
);
