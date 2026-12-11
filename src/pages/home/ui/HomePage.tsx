import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { img } from "@/shared/assets";
import { ROUTES, programPath } from "@/shared/config/routes";
import { Section } from "@/shared/ui/Section";
import { Stagger, StaggerItem } from "@/shared/ui/Reveal";
import { CarCard, cars } from "@/entities/car";
import { HeroSlider } from "@/widgets/hero-slider";
import { BrandPicker } from "@/widgets/brand-picker";
import { CompetitorBanner } from "@/widgets/competitor-banner";
import { Partners } from "@/widgets/partners";
import { Trust } from "@/widgets/trust";
import { VideoBlock } from "@/widgets/video-block";
import { Reviews } from "@/widgets/reviews";
import { Blog } from "@/widgets/blog";

const offers = [
  { title: "Первый автомобиль", image: img.girlWithKey, to: programPath("first-car") },
  { title: "Семейный автомобиль", image: img.travelCar, to: programPath("family") },
  { title: "Экспресс-кредит", image: img.fatherWithKid, to: programPath("express") },
];

export const HomePage = () => (
  <>
    <HeroSlider />

    <BrandPicker />

    <Section
      title="Автомобили в наличии с ПТС"
      action={<Link to={ROUTES.catalog} className="text-sm font-semibold text-brand hover:underline">Показать все</Link>}
    >
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cars.slice(0, 6).map((c) => (
          <StaggerItem key={c.id}><CarCard car={c} /></StaggerItem>
        ))}
      </Stagger>
    </Section>

    <CompetitorBanner />

    <Section title="Спецпредложения">
      <Stagger className="grid gap-4 sm:grid-cols-3">
        {offers.map((o) => (
          <StaggerItem key={o.title}>
            <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
              <Link to={o.to} className="group block overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-xl">
                <div className="h-36 overflow-hidden">
                  <img src={o.image} alt={o.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                </div>
                <p className="p-4 text-sm font-bold group-hover:text-brand">{o.title}</p>
              </Link>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>

    <Partners />
    <Trust />
    <VideoBlock />
    <Reviews />
    <Blog />
  </>
);
