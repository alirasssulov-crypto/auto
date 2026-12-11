import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";
import { Button } from "@/shared/ui/Button";
import { Stagger, StaggerItem } from "@/shared/ui/Reveal";
import { CarCard, cars } from "@/entities/car";
import { useModal } from "@/features/modal";

export const BrandPage = () => {
  const { slug = "" } = useParams();
  const open = useModal((s) => s.open);

  const name = slug.charAt(0).toUpperCase() + slug.slice(1);
  const list = cars.filter((c) => c.brand.toLowerCase() === slug.toLowerCase());

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-4 pt-4">
        <div className="flex flex-col items-center gap-4 rounded-2xl bg-slate-100 p-6 md:flex-row md:p-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <h1 className="text-2xl font-extrabold md:text-4xl">Грандиозная распродажа {name}</h1>
            <p className="mt-2 text-muted">Получите специальную цену на автомобиль</p>
            <Button className="mt-5" onClick={() => open("offer", { title: `Предложение ${name}` })}>
              Получить предложение
            </Button>
          </motion.div>
          <motion.img
            src={img.whiteCorolla}
            alt={name}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md object-contain"
          />
        </div>
      </div>

      <Section title={`Модельный ряд и цены автомобилей ${name}`}>
        {list.length ? (
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((c) => (
              <StaggerItem key={c.id}>
                <CarCard car={c} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <p className="py-10 text-center text-muted">Для марки {name} пока нет автомобилей в наличии.</p>
        )}
      </Section>
    </>
  );
};
