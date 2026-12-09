import { Link } from "react-router-dom";
import { brandLogos, img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { ROUTES } from "@/shared/config/routes";

export const BrandPicker = ({ to = ROUTES.catalog }: { to?: string }) => (
  <Section title="Быстрый подбор авто">
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-11">
      {brandLogos.map((b: (typeof brandLogos)[number]) => (
        <Link key={b.name} to={to}
          className="group flex flex-col items-center gap-1 rounded-xl border border-line bg-white p-2 text-[11px] font-medium transition hover:border-brand hover:shadow">
          <img src={b.logo} alt={b.name} loading="lazy" className="h-9 w-9 object-contain transition group-hover:scale-110" />
          {b.name}
        </Link>
      ))}
    </div>
    <p className="sr-only">{img.logo}</p>
  </Section>
);
