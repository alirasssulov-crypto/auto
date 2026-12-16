import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/shared/ui/Button";
import { cn } from "@/shared/lib/cn";
import { useT } from "@/shared/i18n";
import { calcKasko, calcOsago, franchises, kaskoTariffs, regions, rub, type KaskoInput, type OsagoInput } from "../model/insurance";

type Type = "osago" | "kasko";
export type InsuranceApply = { title: string; price: string; lines: string[] };

type Props = { type?: Type; compact?: boolean; onApply?: (p: InsuranceApply) => void };

const Slider = ({
  label, value, shown, min, max, step, onChange,
}: { label: string; value: number; shown: string; min: number; max: number; step: number; onChange: (v: number) => void }) => (
  <label className="block text-sm">
    <span className="flex justify-between font-semibold">{label} <b>{shown}</b></span>
    <input
      type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)}
      className="mt-2 w-full accent-[var(--color-brand)]"
    />
  </label>
);

const Check = ({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) => (
  <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
    <input type="checkbox" checked={on} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[var(--color-brand)]" />
    {label}
  </label>
);

export const InsuranceCalc = ({ type: startType = "osago", compact, onApply }: Props) => {
  const { t } = useT();
  const [type, setType] = useState<Type>(startType);
  // общие данные водителя
  const [age, setAge] = useState(30);
  const [exp, setExp] = useState(8);
  // ОСАГО
  const [regionId, setRegionId] = useState<OsagoInput["regionId"]>("city");
  const [power, setPower] = useState(105);
  const [safeYears, setSafeYears] = useState(0);
  const [accident, setAccident] = useState(false);
  const [unlimited, setUnlimited] = useState(false);
  const [months, setMonths] = useState(12);
  // КАСКО
  const [price, setPrice] = useState(1500000);
  const [tariffId, setTariffId] = useState<KaskoInput["tariffId"]>("optimal");
  const [franchise, setFranchise] = useState(15000);
  const [carAge, setCarAge] = useState(2);

  const osago = useMemo(
    () => calcOsago({ regionId, power, safeYears, accident, age, exp, unlimited, months }),
    [regionId, power, safeYears, accident, age, exp, unlimited, months],
  );
  const kasko = useMemo(
    () => calcKasko({ price, tariffId, franchise, age, exp, carAge }),
    [price, tariffId, franchise, age, exp, carAge],
  );
  const res = type === "osago" ? osago : kasko;

  const apply = () =>
    onApply?.({
      title: type === "osago" ? t("ОСАГО") : `${t("КАСКО")} «${t(kaskoTariffs.find((k) => k.id === tariffId)?.label ?? "")}»`,
      price: `≈ ${rub(res.total)}${type === "osago" ? "" : ` ${t("в год")}`}`,
      lines: res.parts.map(([k, v]) => `${t(k)}: ${v}`),
    });

  return (
    <div className="rounded-2xl border border-line bg-white p-4 md:p-6">
      <div role="tablist" className="mb-5 inline-flex rounded-lg bg-slate-100 p-1 text-sm font-semibold">
        {([["osago", "ОСАГО"], ["kasko", "КАСКО"]] as const).map(([k, label]) => (
          <button
            key={k} role="tab" aria-selected={type === k} onClick={() => setType(k)}
            className={cn("rounded-md px-5 py-2 transition", type === k ? "bg-white text-ink shadow" : "text-muted hover:text-ink")}
          >
            {t(label)}
          </button>
        ))}
      </div>

      <div className={cn("grid gap-6", !compact && "md:grid-cols-[1.3fr_1fr]")}>
        <div className="space-y-5">
          {type === "osago" ? (
            <>
              <label className="block text-sm">
                <span className="font-semibold">{t("Регион регистрации")}</span>
                <select value={regionId} onChange={(e) => setRegionId(e.target.value as OsagoInput["regionId"])} className="mt-2 h-11 w-full rounded-lg border border-line bg-white px-3">
                  {regions.map((r) => <option key={r.id} value={r.id}>{t(r.label)}</option>)}
                </select>
              </label>
              <Slider label={t("Мощность двигателя")} value={power} shown={`${power} ${t("л.с.")}`} min={50} max={300} step={5} onChange={setPower} />
              <Slider label={t("Лет без аварий")} value={safeYears} shown={`${safeYears}`} min={0} max={10} step={1} onChange={setSafeYears} />
              <Slider label={t("Срок полиса")} value={months} shown={`${months} ${t("мес.")}`} min={3} max={12} step={1} onChange={setMonths} />
              <Check label={t("Без ограничения числа водителей")} on={unlimited} onChange={setUnlimited} />
              <Check label={t("Была авария по моей вине в этом году")} on={accident} onChange={setAccident} />
            </>
          ) : (
            <>
              <Slider label={t("Стоимость автомобиля")} value={price} shown={rub(price)} min={500000} max={5000000} step={50000} onChange={setPrice} />
              <Slider label={t("Возраст автомобиля")} value={carAge} shown={`${carAge} ${t("г.")}`} min={0} max={15} step={1} onChange={setCarAge} />
              <div>
                <p className="mb-2 text-sm font-semibold">{t("Тариф")}</p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {kaskoTariffs.map((k) => (
                    <button
                      key={k.id} onClick={() => setTariffId(k.id)} aria-pressed={k.id === tariffId}
                      className={cn("rounded-lg border px-3 py-2 text-left text-sm transition", k.id === tariffId ? "border-brand bg-red-50" : "border-line hover:border-brand")}
                    >
                      <b className="block">{t(k.label)}</b>
                      <span className="text-xs text-muted">{t(k.hint)}</span>
                    </button>
                  ))}
                </div>
              </div>
              <label className="block text-sm">
                <span className="font-semibold">{t("Франшиза")}</span>
                <select value={franchise} onChange={(e) => setFranchise(+e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-line bg-white px-3">
                  {franchises.map((f) => <option key={f.v} value={f.v}>{t(f.label)}</option>)}
                </select>
              </label>
            </>
          )}
          <Slider label={t("Возраст водителя")} value={age} shown={`${age}`} min={18} max={70} step={1} onChange={(v) => { setAge(v); setExp((e) => Math.min(e, Math.max(v - 18, 0))); }} />
          <Slider label={t("Стаж вождения")} value={exp} shown={`${exp} ${t("л.")}`} min={0} max={Math.max(age - 18, 0)} step={1} onChange={setExp} />
        </div>

        <div className="flex flex-col justify-between rounded-xl bg-slate-50 p-5">
          <div>
            <p className="text-sm text-muted">{type === "osago" ? t("Стоимость полиса") : t("Стоимость в год")}</p>
            <motion.p key={Math.round(res.total)} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-extrabold text-brand">
              ≈ {rub(res.total)}
            </motion.p>
            {type === "kasko" && <p className="text-sm text-muted">≈ {rub(kasko.monthly)} {t("в месяц")}</p>}
            <dl className="mt-4 divide-y divide-line">
              {res.parts.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 py-2 text-sm text-muted">
                  <dt>{t(k)}</dt>
                  <dd className="font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted">{t("Расчёт ориентировочный. Точную цену подтвердит страховая компания.")}</p>
          </div>
          {onApply && <Button className="mt-5 w-full" onClick={apply}>{t("Оформить полис")}</Button>}
        </div>
      </div>
    </div>
  );
};
