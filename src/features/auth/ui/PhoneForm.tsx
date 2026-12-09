import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { phoneSchema, type PhoneValues } from "../model/schema";
import { formatPhone } from "@/shared/lib/phone";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";

export const PhoneForm = ({ onDone }: { onDone: (phone: string) => void }) => {
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } =
    useForm<PhoneValues>({ resolver: zodResolver(phoneSchema), defaultValues: { phone: "" } });

  return (
    <form
      onSubmit={handleSubmit(async ({ phone }) => {
        await new Promise((r) => setTimeout(r, 500)); // TODO: API отправки SMS
        onDone(phone);
      })}
      className="space-y-4"
    >
      <Input
        {...register("phone", { onChange: (e) => setValue("phone", formatPhone(e.target.value)) })}
        inputMode="tel"
        autoComplete="tel"
        placeholder="+7 (___) ___-__-__"
        error={errors.phone?.message}
      />
      <Button className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Отправляем…" : "Получить код"}
      </Button>
    </form>
  );
};
