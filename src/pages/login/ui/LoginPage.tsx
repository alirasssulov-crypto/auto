import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PhoneForm, OtpForm, useAuth } from "@/features/auth";
import { ROUTES } from "@/shared/config/routes";
import { useT } from "@/shared/i18n";

export const LoginPage = () => {
  const [phone, setPhone] = useState<string | null>(null);
  const login = useAuth((s) => s.login);
  const nav = useNavigate();
  const { t } = useT();

  return (
    <div className="mx-auto grid min-h-[60vh] max-w-md place-items-center px-4 py-10">
      <div className="w-full rounded-2xl border border-line bg-white p-6 shadow-sm md:p-8">
        <h1 className="mb-1 text-2xl font-extrabold">{t("Вход по телефону")}</h1>
        <p className="mb-6 text-sm text-muted">{t("Отправим код подтверждения в SMS")}</p>
        <AnimatePresence mode="wait">
          <motion.div key={phone ? "otp" : "phone"} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
            {phone ? (
              <OtpForm phone={phone} onBack={() => setPhone(null)} onDone={() => { login(phone); nav(ROUTES.home); }} />
            ) : (
              <PhoneForm onDone={setPhone} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
