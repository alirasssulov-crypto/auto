export type Car = {
  id: string;
  brand: string;
  name: string;
  trim: string;
  price: number;
  credit: number;
  image: string;
  tags: string[];
  fit?: "contain" | "cover"; // cover — для широких фото, contain — для PNG без фона
};
