import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export const Section = ({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) => (
  <section className="mx-auto w-full max-w-[1200px] px-4 py-8 md:py-12">
    <Reveal>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-xl font-bold md:text-3xl">{title}</h2>
        {action}
      </div>
      {children}
    </Reveal>
  </section>
);
