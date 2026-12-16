import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { brandLogos, bodyTypes, img } from "@/shared/assets";
import { ROUTES, programPath, brandPath } from "@/shared/config/routes";
import { programs } from "@/pages/program/model/programs";
import { useT } from "@/shared/i18n";

export type MenuKey = "catalog" | "credit" | "offers";

const offers = [
  { title: "Госпрограмма Trade-in", image: img.kiaRio, to: programPath("trade-in") },
  { title: "Распродажа Toyota", image: img.whiteCorolla, to: brandPath("toyota") },
  { title: "Экспресс-кредит", image: img.fatherWithKid, to: programPath("express") },
];

export const MegaMenu = ({ kind, onClose }: { kind: MenuKey; onClose: () => void }) => {
  const { t } = useT();
  return (
  <motion.div
    initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.15 }}
    className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-lg xl:block"
  >
    <div className="mx-auto max-w-[1200px] px-4 py-6" onClick={onClose}>
      {kind === "catalog" && (
        <>
          <div className="grid grid-cols-6 gap-3 lg:grid-cols-11">
            {brandLogos.map((b) => (
              <Link key={b.name} to={ROUTES.catalog} className="flex flex-col items-center gap-1 rounded-lg p-2 text-[11px] hover:bg-slate-50 hover:text-brand">
                <img src={b.logo} alt="" className="h-8 w-8 object-contain" />{b.name}
              </Link>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-5 gap-3 border-t border-line pt-4 lg:grid-cols-9">
            {bodyTypes.map((b) => (
              <Link key={b.name} to={ROUTES.selectNew} className="flex flex-col items-center gap-1 text-xs hover:text-brand">
                <img src={b.image} alt="" className="h-10 object-contain" />{t(b.name)}
              </Link>
            ))}
          </div>
        </>
      )}

      {kind === "credit" && (
        <div className="grid grid-cols-4 gap-4">
          {programs.map((p) => (
            <Link key={p.slug} to={programPath(p.slug)} className="group flex items-center gap-3 rounded-xl border border-line p-2 hover:border-brand">
              <img src={p.image} alt="" className="h-14 w-20 rounded-lg object-cover" />
              <span className="text-sm font-semibold group-hover:text-brand">{t(p.title)}</span>
            </Link>
          ))}
        </div>
      )}

      {kind === "offers" && (
        <div className="grid grid-cols-3 gap-4">
          {offers.map((o) => (
            <Link key={o.title} to={o.to} className="group overflow-hidden rounded-xl border border-line">
              <img src={o.image} alt="" className="h-28 w-full object-cover transition group-hover:scale-105" />
              <p className="p-3 text-sm font-semibold">{t(o.title)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  </motion.div>
  );
};
