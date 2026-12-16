import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/shared/ui/Button";
import { cn } from "@/shared/lib/cn";
import { taxiCars } from "@/entities/taxi-car";
import { useT } from "@/shared/i18n";
import { calcCost, calcIncome, programs, rub, type ProgramId } from "../model/calc";

type Tab = "cost" | "income";

/** Данные для заявки: совместимы с ModalPayload */
export type TaxiCalcApply = { title: string; image: string; price: string; lines: string[] };

type Props = {
  carId?: string;
  tab?: Tab;
  /** Компактный вид для модального окна */
  compact?: boolean;
  onApply?: (payload: TaxiCalcApply) => void;
};

const available = taxiCars.filter((c) => !c.sold);

const Slider = ({
  label, value, shown, min, max, step, onChange,
}: { label: string; value: number; shown: string; min: number; max: number; step: number; onChange: (v: number) => void }) => (
  <label className="block text-sm">
    <span className="flex justify-between font-semibold">{label} <b>{shown}</b></span>
    <input
      type="range" min={min} max={max} step={step} value={value}
      onChange={(e) => onChange(+e.target.value)}
      className="mt-2 w-full accent-[var(--color-brand)]"
    />
  </label>
);

const Row = ({ k, v, strong }: { k: string; v: string; strong?: boolean }) => {
  const { t } = useT();
  return (
  <div className={cn("flex justify-between gap-3 py-2 text-sm", strong ? "font-bold text-brand" : "text-muted")}>
    <dt>{t(k)}</dt>
    <dd className={cn(!strong && "font-semibold text-ink")}>{v}</dd>
  </div>
  );
};

export const TaxiCalc = ({ carId, tab: startTab = "cost", compact, onApply }: Props) => {
  const { t } = useT();
  const [tab, setTab] = useState<Tab>(startTab);
  const [id, setId] = useState(available.find((c) => c.id === carId)?.id ?? available[0].id);
  const [programId, setProgramId] = useState<ProgramId>("installment");
  const [down, setDown] = useState(0);
  const [months, setMonths] = useState(36);
  const [revenue, setRevenue] = useState(4500);
  const [fuel, setFuel] = useState(900);
  const [commission, setCommission] = useState(15);
  const [days, setDays] = useState(26);

  const car = available.find((c) => c.id === id) ?? available[0];
  const program = programs.find((p) => p.id === programId) ?? programs[0];
  const term = Math.min(months, program.maxMonths);

  const cost = useMemo(
    () => calcCost({ price: car.price, down, months: term, rate: program.rate }),
    [car.price, down, term, program.rate],
  );
  const income = useMemo(
    () => calcIncome({ revenue, fuel, commission, days, payment: cost.monthly, down }),
    [revenue, fuel, commission, days, cost.monthly, down],
  );

  const pickCar = (next: string) => {
    setId(next);
    setDown(0);
  };

  const apply = () =>
    onApply?.({
      title: `${car.name} ${car.trim}`,
      image: car.image,
      price: `${rub(cost.monthly)}/${t("мес")} · ${t(program.label)}`,
      lines: [
        `${t("Стоимость авто")} ${rub(car.price)}`,
        `${t("Первоначальный взнос")} ${rub(down)}`,
        `${t("Срок")} ${term} ${t("мес.")} · ≈ ${rub(cost.perDay)} ${t("в день")}`,
      ],
    });

  return (
    <div className="rounded-2xl border border-line bg-white p-4 md:p-6">
      <div role="tablist" className="mb-5 inline-flex rounded-lg bg-slate-100 p-1 text-sm font-semibold">
        {([["cost", "Стоимость авто"], ["income", "Доход водителя"]] as const).map(([k, label]) => (
          <button
            key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
            className={cn("rounded-md px-4 py-2 transition", tab === k ? "bg-white shadow text-ink" : "text-muted hover:text-ink")}
          >
            {t(label)}
          </button>
        ))}
      </div>

      <div className={cn("grid gap-6", !compact && "md:grid-cols-[1.3fr_1fr]")}>
        {/* ---------- настройки ---------- */}
        <div className="space-y-5">
          {tab === "cost" ? (
            <>
              <label className="block text-sm">
                <span className="font-semibold">{t("Автомобиль")}</span>
                <select
                  value={car.id} onChange={(e) => pickCar(e.target.value)}
                  className="mt-2 h-11 w-full rounded-lg border border-line bg-white px-3"
                >
                  {available.map((c, i) => (
                    <option key={c.id} value={c.id}>№{i + 1} · {c.name} {c.trim} — {rub(c.price)}</option>
                  ))}
                </select>
              </label>

              <div>
                <p className="mb-2 text-sm font-semibold">{t("Программа")}</p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {programs.map((p) => (
                    <button
                      key={p.id} onClick={() => setProgramId(p.id)} aria-pressed={p.id === program.id}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-left text-sm transition",
                        p.id === program.id ? "border-brand bg-red-50" : "border-line hover:border-brand",
                      )}
                    >
                      <b className="block">{t(p.label)}</b>
                      <span className="text-xs text-muted">{t(p.hint)}, {t("до")} {p.maxMonths} {t("мес.")}</span>
                    </button>
                  ))}
                </div>
              </div>

              <Slider label={t("Первоначальный взнос")} value={down} shown={rub(down)} min={0} max={Math.round(car.price * 0.5)} step={5000} onChange={setDown} />
              <Slider label={t("Срок")} value={term} shown={`${term} ${t("мес.")}`} min={6} max={program.maxMonths} step={6} onChange={setMonths} />
            </>
          ) : (
            <>
              <Slider label={t("Выручка за рабочий день")} value={revenue} shown={rub(revenue)} min={2000} max={10000} step={100} onChange={setRevenue} />
              <Slider label={t("Топливо за день")} value={fuel} shown={rub(fuel)} min={300} max={2500} step={50} onChange={setFuel} />
              <Slider label={t("Комиссия агрегатора")} value={commission} shown={`${commission}%`} min={0} max={30} step={1} onChange={setCommission} />
              <Slider label={t("Рабочих дней в месяц")} value={days} shown={`${days}`} min={10} max={30} step={1} onChange={setDays} />
              <p className="rounded-lg bg-slate-50 p-3 text-xs text-muted">
                {t("Платёж по авто берётся из вкладки «Стоимость авто»: {car}, {program}, {term} мес.", { car: car.name, program: t(program.label), term })}
              </p>
            </>
          )}
        </div>

        {/* ---------- результат ---------- */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-50 p-5">
          {tab === "cost" ? (
            <div>
              <p className="text-sm text-muted">{t("Платёж в месяц")}</p>
              <motion.p key={Math.round(cost.monthly)} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-extrabold text-brand">
                {rub(cost.monthly)}
              </motion.p>
              <p className="text-sm text-muted">≈ {rub(cost.perDay)} {t("в день")}</p>
              <dl className="mt-4 divide-y divide-line">
                <Row k="Стоимость авто" v={rub(car.price)} />
                <Row k="Первоначальный взнос" v={rub(down)} />
                <Row k="Сумма в рассрочку или кредит" v={rub(cost.body)} />
                <Row k="Переплата" v={rub(cost.overpay)} />
                <Row k="Всего к оплате" v={rub(cost.total)} strong />
              </dl>
            </div>
          ) : (
            <div>
              <p className="text-sm text-muted">{t("Чистый доход в месяц")}</p>
              <motion.p
                key={Math.round(income.net)} initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}
                className={cn("text-3xl font-extrabold", income.net > 0 ? "text-emerald-600" : "text-brand")}
              >
                {rub(income.net)}
              </motion.p>
              <p className="text-sm text-muted">≈ {rub(income.perDay)} {t("за рабочий день")}</p>
              <dl className="mt-4 divide-y divide-line">
                <Row k="Выручка за месяц" v={rub(income.gross)} />
                <Row k="Топливо" v={`−${rub(income.fuelSum)}`} />
                <Row k="Комиссия агрегатора" v={`−${rub(income.fee)}`} />
                <Row k="Платёж по авто" v={`−${rub(cost.monthly)}`} />
                <Row k="Чистый доход" v={rub(income.net)} strong />
              </dl>
              <p className="mt-3 text-xs text-muted">
                {income.net <= 0
                  ? t("Платёж больше дохода. Увеличьте срок, взнос или число рабочих дней.")
                  : `${t("Платёж занимает {share}% дохода до платежа", { share: Math.round(income.paymentShare) })}${
                      income.payback ? `, ${t("взнос окупится примерно за {months} мес.", { months: Math.ceil(income.payback) })}` : "."
                    }`}
              </p>
            </div>
          )}

          {onApply && (
            <Button className="mt-5 w-full" onClick={apply}>
              {t("Оставить заявку на этот расчёт")}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
