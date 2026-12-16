import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { otpSchema, type OtpValues } from "../model/schema";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { useT } from "@/shared/i18n";

const MOCK_CODE = "1234"; // TODO: заменить на запрос к API

export const OtpForm = ({ phone, onDone, onBack }: { phone: string; onDone: () => void; onBack: () => void }) => {
  const { t } = useT();
  const { register, handleSubmit, setError, formState: { errors } } =
    useForm<OtpValues>({ resolver: zodResolver(otpSchema) });

  return (
    <form
      onSubmit={handleSubmit(({ code }) =>
        code === MOCK_CODE ? onDone() : setError("code", { message: t("Неверный код") }),
      )}
      className="space-y-4"
    >
      <p className="text-sm text-muted">{t("Код отправлен на {phone}. Тестовый код: 1234", { phone })}</p>
      <Input
        {...register("code")}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={4}
        placeholder="____"
        className="text-center text-2xl tracking-[.5em]"
        error={errors.code?.message ? t(errors.code.message) : undefined}
      />
      <Button className="w-full">{t("Войти")}</Button>
      <Button type="button" variant="ghost" className="w-full" onClick={onBack}>{t("Изменить номер")}</Button>
    </form>
  );
};
