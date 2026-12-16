import { brands } from "@/entities/car";
import { useT } from "@/shared/i18n";

const cols = [
  { title: "Кредит и рассрочка", items: ["Экспресс-кредит", "Семейный автомобиль", "Первый автомобиль", "Работникам медицины", "Рассрочка", "Trade-in"] },
  { title: "Контакты", items: ["+7 (800) 551-94-31", "+7 (495) 292-18-67", "Ежедневно с 08:00 до 21:00", "Москва, 38 км МКАД, 66с1"] },
];

export const Footer = () => {
  const { t } = useT();
  return (
    <footer className="mt-12 bg-ink text-white">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-10 md:grid-cols-3 lg:grid-cols-4">
        <div className="md:col-span-3 lg:col-span-2">
          <h4 className="mb-4 text-sm font-bold">{t("Каталог авто")}</h4>
          <ul className="grid grid-cols-3 gap-x-4 gap-y-2 text-sm text-white/70 sm:grid-cols-4 md:grid-cols-5">
            {brands.map((b) => (
              <li key={b}><a href="#" className="hover:text-white">{b}</a></li>
            ))}
          </ul>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="mb-4 text-sm font-bold">{t(c.title)}</h4>
            <ul className="space-y-2 text-sm text-white/70">
              {c.items.map((i) => <li key={i}>{t(i)}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © 2021 {t('Автосалон "ABC AUTO". Официальный дилер')}
      </div>
    </footer>
  );
};
