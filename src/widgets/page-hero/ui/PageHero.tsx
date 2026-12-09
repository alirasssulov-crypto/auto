import { motion } from "framer-motion";
import { LeadForm } from "@/widgets/lead-form";
import { cn } from "@/shared/lib/cn";

const tones = {
  blue: "from-sky-800 to-sky-500 text-white",
  yellow: "from-yellow-400 to-yellow-300 text-ink",
  dark: "from-slate-900 to-slate-600 text-white",
  red: "from-red-800 to-red-500 text-white",
} as const;

type Props = {
  title: string; badge?: string; bullets?: string[]; image: string;
  tone?: keyof typeof tones; formTitle?: string; cta?: string;
};

export const PageHero = ({ title, badge, bullets = [], image, tone = "blue", formTitle, cta }: Props) => (
  <div className="mx-auto max-w-[1200px] px-4 pt-4">
    <div className={cn("relative overflow-hidden rounded-2xl bg-gradient-to-r p-6 pb-36 md:p-10 md:pb-28", tones[tone])}>
      <img src={image} alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 md:opacity-60" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-lg">
        <h1 className="text-2xl font-extrabold md:text-4xl">{title}</h1>
        {badge && <span className="mt-3 inline-block rounded-lg bg-brand px-3 py-1 text-lg font-bold text-white">{badge}</span>}
        <ul className="mt-4 space-y-2 text-sm">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-brand" />{b}</li>
          ))}
        </ul>
      </motion.div>
    </div>
    <div className="relative -mt-24 px-3 md:-mt-16 md:px-8">
      <LeadForm title={formTitle} cta={cta} />
    </div>
  </div>
);
