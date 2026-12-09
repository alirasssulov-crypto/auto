import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { otpSchema, type OtpValues } from "../model/schema";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";

const MOCK_CODE = "1234"; // TODO: заменить на запрос к API

export const OtpForm = ({ phone, onDone, onBack }: { phone: string; onDone: () => void; onBack: () => void }) => {
  const { register, handleSubmit, setError, formState: { errors } } =
    useForm<OtpValues>({ resolver: zodResolver(otpSchema) });

  return (
    <form
      onSubmit={handleSubmit(({ code }) =>
        code === MOCK_CODE ? onDone() : setError("code", { message: "Неверный код" }),
      )}
      className="space-y-4"
    >
      <p className="text-sm text-muted">Код отправлен на {phone}. Тестовый код: 1234</p>
      <Input
        {...register("code")}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={4}
        placeholder="____"
        className="text-center text-2xl tracking-[.5em]"
        error={errors.code?.message}
      />
      <Button className="w-full">Войти</Button>
      <Button type="button" variant="ghost" className="w-full" onClick={onBack}>Изменить номер</Button>
    </form>
  );
};
