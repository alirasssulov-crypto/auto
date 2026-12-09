import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { img } from "@/shared/assets";
import { ROUTES } from "@/shared/config/routes";
import { Button } from "@/shared/ui/Button";

export const NotFoundPage = () => (
  <section className="grid min-h-[70vh] place-items-center bg-gradient-to-b from-ink to-red-950 px-4 text-center text-white">
    <div>
      <div className="flex items-center justify-center text-[120px] font-extrabold leading-none md:text-[180px]">
        4
        <motion.img src={img.redKia} alt="" initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 80 }}
          className="mx-2 h-20 w-32 object-contain md:h-32 md:w-52" />
        4
      </div>
      <p className="mt-2 text-lg">Страница не найдена!</p>
      <Link to={ROUTES.home}><Button className="mt-6">На главную</Button></Link>
    </div>
  </section>
);
