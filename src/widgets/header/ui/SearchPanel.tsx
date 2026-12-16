import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ROUTES, usedCarPath } from "@/shared/config/routes";
import { cars } from "@/entities/car";
import { usedCars } from "@/entities/used-car";
import { taxiCars } from "@/entities/taxi-car";
import { useT } from "@/shared/i18n";

export const SearchPanel = ({ onClose }: { onClose: () => void }) => {
  const { t } = useT();
  const [q, setQ] = useState("");

  const all = useMemo(
    () => [
      ...cars.map((c) => ({ id: `n${c.id}`, title: `${c.name} ${c.trim}`, to: ROUTES.catalog, tag: "Новые" })),
      ...usedCars.map((c) => ({ id: `u${c.id}`, title: `${c.name} ${c.year}`, to: usedCarPath(c.id), tag: "С пробегом" })),
      ...taxiCars.map((c) => ({ id: `t${c.id}`, title: `${c.name} ${c.trim}`, to: ROUTES.taxi, tag: "Такси" })),
    ],
    [],
  );
  const res = q.trim() ? all.filter((x) => x.title.toLowerCase().includes(q.toLowerCase())).slice(0, 8) : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
      className="absolute inset-x-0 top-full border-b border-line bg-white shadow-lg"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-4">
        <input
          autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Поиск по автомобилям…")}
          className="h-12 w-full rounded-lg border border-line px-4 outline-none focus:border-brand"
        />
        {q && (
          <ul className="mt-3 divide-y divide-line">
            {res.length ? res.map((r) => (
              <li key={r.id}>
                <Link to={r.to} onClick={onClose} className="flex justify-between py-2.5 text-sm hover:text-brand">
                  <span>{r.title}</span><span className="text-muted">{t(r.tag)}</span>
                </Link>
              </li>
            )) : <li className="py-3 text-sm text-muted">{t("Ничего не найдено")}</li>}
          </ul>
        )}
      </div>
    </motion.div>
  );
};
