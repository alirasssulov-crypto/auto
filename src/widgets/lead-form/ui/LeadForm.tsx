import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { cn } from "@/shared/lib/cn";
import { formatPhone } from "@/shared/lib/phone";
import { useT } from "@/shared/i18n";

const schema = z.object({
  name: z.string().min(2, "Введите имя"),
  phone: z.string().refine((v) => v.replace(/\D/g, "").length === 11, "Введите номер полностью"),
});
type Values = z.infer<typeof schema>;

type Props = {
  title?: string;
  cta?: string;
  stacked?: boolean;
  onSuccess?: () => void;
};

export const LeadForm = ({ title = "Получите специальную цену", cta = "Получить предложение", stacked, onSuccess }: Props) => {
  const { t } = useT();
  const [done, setDone] = useState(false);
  const { register, handleSubmit, setValue, reset, formState: { errors, isSubmitting } } =
    useForm<Values>({ resolver: zodResolver(schema), defaultValues: { name: "", phone: "" } });

  return (
    <div className={cn(!stacked && "rounded-2xl bg-white p-4 text-ink shadow-lg md:p-5")}>
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-4 text-center">
            <p className="text-lg font-bold">{t("Заявка отправлена")}</p>
            <p className="mt-1 text-sm text-muted">{t("Менеджер перезвонит в течение 15 минут")}</p>
            <Button variant="ghost" className="mt-4" onClick={() => { reset(); setDone(false); }}>{t("Отправить ещё")}</Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(async () => {
              await new Promise((r) => setTimeout(r, 600)); // TODO: API
              if (onSuccess) onSuccess();
              else setDone(true);
            })}
            className={cn("grid gap-3", !stacked && "md:grid-cols-[auto_1fr_1fr_auto] md:items-start")}
          >
            {title && <p className="text-sm font-bold md:max-w-[140px]">{t(title)}</p>}
            <Input {...register("name")} placeholder={t("Ваше имя")} autoComplete="name" error={errors.name?.message ? t(errors.name.message) : undefined} />
            <Input
              {...register("phone", { onChange: (e) => setValue("phone", formatPhone(e.target.value)) })}
              inputMode="tel" autoComplete="tel" placeholder="+7 (___) ___-__-__" error={errors.phone?.message ? t(errors.phone.message) : undefined}
            />
            <Button disabled={isSubmitting} className="h-12">{isSubmitting ? t("Отправляем…") : t(cta)}</Button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
