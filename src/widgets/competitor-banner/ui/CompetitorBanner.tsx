import { img } from "@/shared/assets";
import { Button } from "@/shared/ui/Button";
import { Reveal } from "@/shared/ui/Reveal";

export const CompetitorBanner = () => (
  <section className="mx-auto max-w-[1200px] px-4 py-6">
    <Reveal>
      <div className="flex flex-col items-center gap-4 rounded-2xl bg-ink p-6 text-white md:flex-row md:p-8">
        <img src={img.glov} alt="" className="h-32 w-32 object-contain md:h-44 md:w-44" />
        <div className="flex-1">
          <h3 className="text-xl font-extrabold md:text-2xl">ПЕРЕБЬЕМ ПРЕДЛОЖЕНИЯ ОТ КОНКУРЕНТОВ!</h3>
          <p className="mt-1 text-sm text-white/70">Скидки до 150 000 ₽ на стоимость автомобиля</p>
        </div>
        <Button className="w-full md:w-auto">Получить предложение</Button>
      </div>
    </Reveal>
  </section>
);
