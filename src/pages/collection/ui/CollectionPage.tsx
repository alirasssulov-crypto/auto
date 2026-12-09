import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ROUTES, collectionPath } from "@/shared/config/routes";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { CarCard, cars } from "@/entities/car";
import { collections } from "@/entities/collection";
import { FilterPanel, type Filters } from "@/widgets/filter-panel";

export const CollectionPage = () => {
  const { slug } = useParams();
  const col = collections.find((c) => c.slug === slug);
  const [f, setF] = useState<Filters>({});
  if (!col) return <Navigate to={ROUTES.collections} replace />;

  const list = cars.filter((c) => (!f.brand || c.brand === f.brand) && (!f.maxPrice || c.price <= f.maxPrice));

  return (
    <>
      <Section title={col.title}>
        <FilterPanel onApply={setF} />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
        {!list.length && <p className="py-10 text-center text-muted">Нет авто по этим параметрам</p>}
        <div className="mt-6 text-center"><Button>Показать все</Button></div>
      </Section>

      <Section title="О подборке">
        <p className="max-w-3xl text-sm leading-relaxed text-muted">
          В подборку «{col.title}» мы собрали автомобили, которые лучше всего подходят под этот сценарий: надёжные, практичные и с выгодными условиями покупки. Менеджеры помогут выбрать комплектацию и оформить кредит.
        </p>
      </Section>

      <Section title="Другие подборки">
        <div className="grid gap-4 sm:grid-cols-3">
          {collections.filter((c) => c.slug !== slug).slice(0, 3).map((c) => (
            <Link key={c.slug} to={collectionPath(c.slug)} className="group overflow-hidden rounded-2xl border border-line bg-white">
              <img src={c.image} alt="" loading="lazy" className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105" />
              <p className="p-3 text-sm font-bold group-hover:text-brand">{c.title}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
};
