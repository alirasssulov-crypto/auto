import { Section } from "@/shared/ui/Section";

const items = [
  { name: "Яндекс Карты", rating: 4.5, reviews: 90 },
  { name: "Google Maps", rating: 4.1, reviews: 74 },
  { name: "Сайт отзывов", rating: 4.7, reviews: 52 },
  { name: "Автоотзывы", rating: 4.6, reviews: 38 },
];

export const Trust = () => (
  <Section title="Нам доверяют">
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((i) => (
        <div key={i.name} className="flex items-center justify-between rounded-xl border border-line bg-white p-4">
          <div>
            <p className="text-sm font-bold">{i.name}</p>
            <p className="text-xs text-muted">{i.reviews} отзывов</p>
          </div>
          <span className="rounded bg-green-600 px-2 py-1 text-sm font-bold text-white">{i.rating}</span>
        </div>
      ))}
    </div>
  </Section>
);
