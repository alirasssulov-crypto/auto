import { Link } from "react-router-dom";
import { Section } from "@/shared/ui/Section";
import { ROUTES, articlePath } from "@/shared/config/routes";
import { articles } from "@/entities/article";

export const Blog = () => (
  <Section title="Блог" action={<Link to={ROUTES.blog} className="text-sm font-semibold text-brand">Все статьи</Link>}>
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {articles.slice(0, 4).map((a) => (
        <Link key={a.id} to={articlePath(a.id)} className="group block">
          <div className="overflow-hidden rounded-xl">
            <img src={a.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105" />
          </div>
          <p className="mt-2 line-clamp-3 text-sm font-semibold group-hover:text-brand">{a.title}</p>
        </Link>
      ))}
    </div>
  </Section>
);
