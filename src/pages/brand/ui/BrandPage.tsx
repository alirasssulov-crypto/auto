import { useParams } from "react-router-dom";
import { img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { CarCard, cars } from "@/entities/car";

export const BrandPage = () => {
  const { slug = "" } = useParams();
  const name = slug.charAt(0).toUpperCase() + slug.slice(1);
  const list = cars.filter((c) => c.brand.toLowerCase() === slug);

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-4 pt-4">
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-slate-100 p-6 md:flex-row md:p-10">
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold md:text-4xl">Грандиозная распродажа {name}</h1>
            <p className="mt-2 text-muted">Получите специальную цену на автомобиль</p>
            <Button className="mt-5">Получить предложение</Button>
          </div>
          <img src={img.whiteCorolla} alt={name} className="w-full max-w-md object-contain" />
        </div>
      </div>
      <Section title={`Модельный ряд и цены автомобилей ${name}`}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => <CarCard key={c.id} car={c} />)}
        </div>
      </Section>
    </>
  );
};
