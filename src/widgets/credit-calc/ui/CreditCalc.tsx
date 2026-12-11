import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/shared/ui/Button";
import { cn } from "@/shared/lib/cn";
import { useModal } from "@/features/modal";

const rub = (n: number) => Math.round(n).toLocaleString("ru-RU") + " ₽";

const discounts = [
  { id: "credit", label: "Скидка при кредите", value: 50000 },
  { id: "tradein", label: "Выгода по Trade-in", value: 120000 },
  { id: "gov", label: "Госпрограмма 1,9%", value: 0 },
];

const Toggle = ({ on, onChange }: { on: boolean; onChange: () => void }) => (
  <button
    role="switch"
    aria-checked={on}
    onClick={onChange}
    className={cn("relative h-6 w-11 shrink-0 rounded-full transition", on ? "bg-brand" : "bg-slate-300")}
  >
    <motion.span
      layout
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow", on ? "right-0.5" : "left-0.5")}
    />
  </button>
);

export const CreditCalc = ({ basePrice }: { basePrice: number }) => {
  const open = useModal((s) => s.open);
  const [active, setActive] = useState<string[]>(["credit"]);
  const [down, setDown] = useState(0);
  const [months, setMonths] = useState(60);

  const toggle = (id: string) =>
    setActive((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  const { total, monthly } = useMemo(() => {
    const sale = discounts.filter((d) => active.includes(d.id)).reduce((s, d) => s + d.value, 0);
    const total = basePrice - sale;
    const rate = (active.includes("gov") ? 1.9 : 12) / 100 / 12;
    const body = Math.max(total - down, 0);
    const monthly = rate ? (body * rate) / (1 - Math.pow(1 + rate, -months)) : body / months;
    return { total, monthly };
  }, [active, down, months, basePrice]);

  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-white p-5 md:grid-cols-[1.3fr_1fr] md:p-8">
      <div className="space-y-5">
        {discounts.map((d) => (
          <div key={d.id} className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">{d.label}</p>
              {d.value > 0 && <p className="text-xs text-muted">−{rub(d.value)}</p>}
            </div>
            <Toggle on={active.includes(d.id)} onChange={() => toggle(d.id)} />
          </div>
        ))}

        <label className="block text-sm">
          <span className="flex justify-between font-semibold">
            Первоначальный взнос <b>{rub(down)}</b>
          </span>
          <input
            type="range"
            min={0}
            max={Math.round(basePrice * 0.5)}
            step={10000}
            value={down}
            onChange={(e) => setDown(+e.target.value)}
            className="mt-2 w-full accent-[var(--color-brand)]"
          />
        </label>

        <label className="block text-sm">
          <span className="flex justify-between font-semibold">
            Срок кредита <b>{months} мес.</b>
          </span>
          <input
            type="range"
            min={12}
            max={84}
            step={6}
            value={months}
            onChange={(e) => setMonths(+e.target.value)}
            className="mt-2 w-full accent-[var(--color-brand)]"
          />
        </label>
      </div>

      <div className="flex flex-col justify-between rounded-xl bg-slate-50 p-5">
        <div>
          <p className="text-sm text-muted">Цена с учётом выгоды</p>
          <motion.p
            key={total}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-extrabold"
          >
            {rub(total)}
          </motion.p>

          <p className="mt-3 text-sm text-muted">Платёж в месяц</p>
          <motion.p
            key={Math.round(monthly)}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl font-bold text-brand"
          >
            от {rub(monthly)}
          </motion.p>
        </div>

        <Button
          className="mt-5 w-full"
          onClick={() =>
            open("credit", {
              title: "Кредит на авто",
              price: `${rub(total)} · от ${rub(monthly)}/мес`,
            })
          }
        >
          Оформить кредит
        </Button>
      </div>
    </div>
  );
};
