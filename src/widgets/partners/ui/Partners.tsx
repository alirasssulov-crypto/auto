import { img } from "@/shared/assets";
import { Section } from "@/shared/ui/Section";

const banks = [img.alfa, img.bck, img.ros, img.bank];

export const Partners = ({ title = "Банки-партнеры" }: { title?: string }) => (
  <Section title={title}>
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {banks.map((b, n) => (
        <div key={n} className="grid h-20 place-items-center rounded-xl border border-line bg-white p-4 transition hover:shadow">
          <img src={b} alt="Партнёр" className="max-h-full object-contain" />
        </div>
      ))}
    </div>
  </Section>
);
