import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ROUTES } from "@/shared/config/routes";
import { img } from "@/shared/assets";
import { Input } from "@/shared/ui/Input";
import { Button } from "@/shared/ui/Button";
import { articles } from "@/entities/article";
import { Blog } from "@/widgets/blog";
import { QuestionsBanner } from "@/widgets/questions-banner";

const schema = z.object({ name: z.string().min(2, "Введите имя"), text: z.string().min(5, "Минимум 5 символов") });
type Values = z.infer<typeof schema>;

const paragraphs = [
  "Внешне автомобиль выглядит собранно и современно: чёткие линии, светодиодная оптика, защитные накладки по периметру кузова. В городе он ведёт себя уверенно, а на неровной дороге — неожиданно комфортно.",
  "Салон просторный для своего класса, материалы приятные на ощупь, мультимедиа работает быстро. Заднему ряду хватает места даже для высоких пассажиров.",
];

export const ArticlePage = () => {
  const { id } = useParams();
  const article = articles.find((a) => a.id === id);
  const [comments, setComments] = useState<Values[]>([]);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) });
  if (!article) return <Navigate to={ROUTES.blog} replace />;

  return (
    <>
      <article className="mx-auto max-w-3xl px-4 py-8">
        <h1 className="text-2xl font-extrabold md:text-3xl">{article.title}</h1>
        <p className="mt-2 text-xs text-muted">{article.date}</p>
        <img src={article.image} alt="" className="my-6 w-full rounded-2xl object-cover" />
        <p className="text-sm leading-relaxed text-muted">{paragraphs[0]}</p>
        <h2 className="mb-2 mt-6 text-lg font-bold">Оборудование и комплектации</h2>
        <p className="text-sm leading-relaxed text-muted">{paragraphs[1]}</p>
        <img src={img.family1} alt="" loading="lazy" className="my-6 w-full rounded-2xl object-cover" />
        <h2 className="mb-2 text-lg font-bold">Чья это машина по духу?</h2>
        <p className="text-sm leading-relaxed text-muted">{paragraphs[0]} {paragraphs[1]}</p>

        <section className="mt-10">
          <h2 className="mb-4 text-lg font-bold">Комментарии ({comments.length})</h2>
          <form onSubmit={handleSubmit((v) => { setComments((c) => [v, ...c]); reset(); })} className="grid gap-3">
            <Input {...register("name")} placeholder="Ваше имя" error={errors.name?.message} />
            <textarea {...register("text")} rows={3} placeholder="Ваш комментарий"
              className="w-full rounded-lg border border-line p-3 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" />
            {errors.text && <span className="text-xs text-brand">{errors.text.message}</span>}
            <Button className="w-full sm:w-auto sm:justify-self-start">Отправить</Button>
          </form>
          <ul className="mt-4 space-y-3">
            {comments.map((c, i) => (
              <li key={i} className="rounded-xl border border-line bg-white p-3 text-sm"><b>{c.name}</b><p className="mt-1 text-muted">{c.text}</p></li>
            ))}
          </ul>
        </section>
      </article>

      <QuestionsBanner />
      <Blog />
    </>
  );
};
