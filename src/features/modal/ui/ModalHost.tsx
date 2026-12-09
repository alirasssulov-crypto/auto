import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { img } from "@/shared/assets";
import { Button } from "@/shared/ui/Button";
import { LeadForm } from "@/widgets/lead-form";
import { useModal, type ModalKind } from "../model/store";

type Cfg = { title: string; text: string; image: string; cta: string };

const cfg: Record<Exclude<ModalKind, "route" | "thanks">, Cfg> = {
  book: { title: "Забронировать авто", text: "Закрепим цену за вами на 3 дня", image: img.whiteCamry, cta: "Забронировать" },
  offer: { title: "Получить предложение", text: "Персональная цена и скидка до 150 000 ₽", image: img.whiteCamry, cta: "Получить предложение" },
  credit: { title: "Рассчитать кредит", text: "Подберём лучшие условия от банков-партнёров", image: img.family, cta: "Рассчитать" },
  express: { title: "Экспресс-кредит от 1,9%", text: "Решение за 15 минут без справок", image: img.girl, cta: "Подать заявку" },
  callback: { title: "Обратный звонок", text: "Перезвоним в течение 15 минут", image: img.blond, cta: "Жду звонка" },
  tradein: { title: "Выгодный Trade-in", text: "Оценим ваш автомобиль за 15 минут", image: img.lovers, cta: "Оценить авто" },
  installment: { title: "Рассрочка 0%", text: "До 36 месяцев без переплат", image: img.girlInBlack, cta: "Оформить" },
  lock: { title: "Зафиксировать скидку", text: "Скидка сохранится за вами 7 дней", image: img.kiaRio, cta: "Зафиксировать" },
};

export const ModalHost = () => {
  const kind = useModal((s) => s.kind);
  const open = useModal((s) => s.open);
  const close = useModal((s) => s.close);

  useEffect(() => {
    if (!kind) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [kind, close]);

  return (
    <AnimatePresence>
      {kind && (
        <motion.div
          key="overlay"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={close}
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/60 p-4"
        >
          <motion.div
            role="dialog" aria-modal="true"
            initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-white"
          >
            <button onClick={close} aria-label="Закрыть"
              className="absolute right-3 top-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-xl shadow">×</button>

            {kind === "thanks" && (
              <div className="p-6 text-center">
                <img src={img.kiaRio} alt="" className="mx-auto h-32 object-contain" />
                <h3 className="mt-3 text-xl font-extrabold">Спасибо за обращение!</h3>
                <p className="mt-1 text-sm text-muted">Менеджер свяжется с вами в течение 15 минут</p>
                <Button className="mt-5 w-full" onClick={close}>Закрыть</Button>
              </div>
            )}

            {kind === "route" && (
              <div className="p-6">
                <h3 className="text-xl font-extrabold">Как до нас добраться</h3>
                <p className="mt-2 text-sm text-muted">Москва, 38 км МКАД, 66с1. Ежедневно с 08:00 до 21:00.</p>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted">
                  <li>На автомобиле: съезд с МКАД на 38 км, следуйте указателям «ABC AUTO».</li>
                  <li>Бесплатная парковка для клиентов у главного входа.</li>
                  <li>Общественным транспортом: от метро автобус до остановки «Автосалон».</li>
                </ol>
                <a href="https://yandex.ru/maps/?text=Москва, 38 км МКАД, 66с1" target="_blank" rel="noreferrer">
                  <Button className="mt-5 w-full">Открыть на карте</Button>
                </a>
              </div>
            )}

            {kind !== "thanks" && kind !== "route" && (
              <div>
                <img src={cfg[kind].image} alt="" className="h-44 w-full bg-slate-100 object-contain" />
                <div className="p-5">
                  <h3 className="text-xl font-extrabold">{cfg[kind].title}</h3>
                  <p className="mb-4 text-sm text-muted">{cfg[kind].text}</p>
                  <LeadForm stacked title="" cta={cfg[kind].cta} onSuccess={() => open("thanks")} />
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
