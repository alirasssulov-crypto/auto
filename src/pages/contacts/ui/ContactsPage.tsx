import { img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { useModal } from "@/features/modal";

export const ContactsPage = () => {
  const open = useModal((s) => s.open);

  const cards = [
    { t: "Адрес", v: "Россия, Москва, 38 км МКАД, 66с1" },
    { t: "Режим работы", v: "Ежедневно с 08:00 до 21:00" },
    { t: "Телефоны", v: "+7 (800) 551-94-31, +7 (495) 292-18-67" },
  ];

  return (
    <>
      <Section title="Контакты">
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <div key={c.t} className="rounded-2xl border border-line bg-white p-5">
              <p className="text-xs uppercase text-muted">{c.t}</p>
              <p className="mt-1 font-semibold">{c.v}</p>
            </div>
          ))}
        </div>
        <Button className="mt-4" onClick={() => open("route")}>Как до нас добраться</Button>

        <div className="mt-6 overflow-hidden rounded-2xl border border-line">
          <iframe
            title="Карта"
            className="h-72 w-full md:h-96"
            loading="lazy"
            src="https://www.openstreetmap.org/export/embed.html?bbox=37.30%2C55.60%2C37.90%2C55.90&layer=mapnik"
          />
        </div>
      </Section>

      <Section title="О автосалоне ABC">
        <div className="grid items-center gap-6 md:grid-cols-2">
          <p className="text-sm leading-relaxed text-muted">
            Просторный автосалон площадью более 5 000 м², собственная зона выдачи, детская комната и кафе. Менеджеры помогут подобрать автомобиль и оформить кредит за один визит.
          </p>
          <img src={img.office} alt="Автосалон" loading="lazy" className="w-full rounded-2xl object-cover" />
        </div>
      </Section>
    </>
  );
};
