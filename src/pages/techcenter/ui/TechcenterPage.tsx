import { motion } from "framer-motion";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { useModal } from "@/features/modal";

const services = [
  ["Кузовной ремонт", "Покраска, рихтовка, устранение царапин и вмятин."],
  ["Сервисное обслуживание", "Плановое ТО по регламенту производителя."],
  ["Диагностика", "Компьютерная диагностика всех систем автомобиля."],
  ["Шиномонтаж", "Сезонная замена, балансировка и хранение шин."],
  ["Замена масла", "Подбор и замена масла и фильтров."],
  ["Тонировка и защита", "Тонировка, бронирование плёнкой, керамика."],
  ["Установка ГБО", "Газобаллонное оборудование для экономии топлива."],
  ["Подбор запчастей", "Оригинальные запчасти и качественные аналоги."],
  ["Предпродажная подготовка", "Полная подготовка автомобиля к продаже."],
];

export const TechcenterPage = () => {
  const open = useModal((s) => s.open);

  return (
    <Section title="Техцентр" action={<Button onClick={() => open("callback")}>Записаться</Button>}>
      <p className="mb-6 max-w-3xl text-sm text-muted">
        Собственный техцентр ABC AUTO обслуживает автомобили любых марок. Работаем с гарантией на ремонт и запчасти.
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(([t, d], i) => (
          <motion.div key={t} whileHover={{ y: -4 }} className="rounded-2xl border border-line bg-white p-5">
            <span className="text-2xl font-extrabold text-brand/30">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-1 font-bold">{t}</h3>
            <p className="mt-2 text-sm text-muted">{d}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
