import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { articlePath } from "@/shared/config/routes";
import { articles } from "@/entities/article";

export const BlogPage = () => {
  const [count, setCount] = useState(8);

  return (
    <Section title="Блог">
      <div className="grid gap-6 sm:grid-cols-2">
        {articles.slice(0, count).map((a) => (
          <motion.div key={a.id} whileHover={{ y: -4 }}>
            <Link to={articlePath(a.id)} className="group block">
              <div className="overflow-hidden rounded-2xl">
                <img src={a.image} alt="" loading="lazy" className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105" />
              </div>
              <p className="mt-2 text-xs text-muted">{a.date}</p>
              <h3 className="font-bold group-hover:text-brand">{a.title}</h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted">{a.excerpt}</p>
            </Link>
          </motion.div>
        ))}
      </div>
      {count < articles.length && <div className="mt-8 text-center"><Button onClick={() => setCount((c) => c + 4)}>Показать ещё</Button></div>}
    </Section>
  );
};
