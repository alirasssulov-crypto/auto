export type ReviewItem = { id: number; author: string; text: string };

const full =
  "Покупал автомобиль в ABC AUTO. Понравилось, что цену согласовали сразу, без накруток. Кредит одобрили за 15 минут, документы подготовили в тот же день. Менеджер подробно рассказал про комплектации, показал несколько вариантов и помог со страховкой. Забрал машину в день обращения. Рекомендую всем знакомым.";

export const reviewItems: ReviewItem[] = Array.from({ length: 9 }, (_, i) => ({
  id: i,
  author: i % 2 ? "Алексей Орлов" : "Сергей Васильев",
  text: full,
}));
// index.ts:  export { reviewItems } from "./model/data";  export type { ReviewItem } from "./model/data";
