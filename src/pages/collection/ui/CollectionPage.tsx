import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ROUTES, collectionPath } from "@/shared/config/routes";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { Stagger, StaggerItem } from "@/shared/ui/Reveal";
import { CarCard, cars } from "@/entities/car";
import { collections } from "@/entities/collection";
import { useModal } from "@/features/modal";
import { FilterPanel, type Filters } from "@/widgets/filter-panel";

export const CollectionPage = () => {
  const { slug } = useParams();
  const open = useModal((s) => s.open);
  const [f, setF] = useState<Filters>({});

  const col = collections.find((c) => c.slug === slug);
  if (!col) return <Navigate to={ROUTES.collections} replace />;

  const list = cars.filter(
    (c) => (!f.brand || c.brand === f.brand) && (!f.maxPrice || c.price <= f.maxPrice),
  );

  return (
    <>
      <Section title={col.title}>
        <FilterPanel onApply={setF} />

        {list.length ? (
          <Stagger key={`${f.brand}-${f.maxPrice}`} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => (
              <StaggerItem key={c.id}>
                <CarCard car={c} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <p className="py-10 text-center text-muted">Нет авто по этим параметрам</p>
        )}

        <div className="mt-6 text-center">
          <Button onClick={() => open("callback")}>Показать все</Button>
        </div>
      </Section>

      <Section title="О подборке">
        <p className="max-w-3xl text-sm leading-relaxed text-muted">
          В подборку «{col.title}» мы собрали автомобили, которые лучше всего подходят под этот сценарий: надёжные,
          практичные и с выгодными условиями покупки. Менеджеры помогут выбрать комплектацию и оформить кредит.
        </p>
      </Section>

      <Section title="Другие подборки">
        <div className="grid gap-4 sm:grid-cols-3">
          {collections
            .filter((c) => c.slug !== slug)
            .slice(0, 3)
            .map((c) => (
              <Link
                key={c.slug}
                to={collectionPath(c.slug)}
                className="group overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-xl"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={c.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <p className="p-3 text-sm font-bold group-hover:text-brand">{c.title}</p>
              </Link>
            ))}
        </div>
      </Section>
    </>
  );
};
