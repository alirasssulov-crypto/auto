import { img } from "@/shared/assets";
import { Reveal } from "@/shared/ui/Reveal";
import { LeadForm } from "@/widgets/lead-form";

export const QuestionsBanner = () => (
  <section className="mx-auto max-w-[1200px] px-4 py-6">
    <Reveal>
      <div className="grid items-center gap-4 overflow-hidden rounded-2xl bg-slate-100 pt-6 md:grid-cols-[1.3fr_1fr] md:pt-0">
        <div className="px-6 pb-6 md:py-8 md:pl-8">
          <h3 className="text-xl font-extrabold md:text-2xl">Остались вопросы?</h3>
          <p className="mb-4 mt-1 text-sm text-muted">Оставьте заявку, и мы перезвоним в течение 15 минут</p>
          <LeadForm stacked title="" cta="Задать вопрос" />
        </div>
        <img src={img.beautifulGirl} alt="" className="mx-auto h-56 object-contain md:h-72" loading="lazy" />
      </div>
    </Reveal>
  </section>
);
