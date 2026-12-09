export const ROUTES = {
  home: "/",
  catalog: "/catalog",
  brand: "/brand/:slug",
  model: "/model/:slug",
  modelCredit: "/model/:slug/credit",
  used: "/used",
  usedCar: "/used/:id",
  credit: "/credit",
  program: "/credit/:slug",
  taxi: "/taxi",
  insurance: "/insurance",
  favorites: "/favorites",
  login: "/login",
  about: "/about",
  techcenter: "/techcenter",
  reviews: "/reviews",
  contacts: "/contacts",
  selectNew: "/select/new",
  selectUsed: "/select/used",
  collections: "/collections",
  collection: "/collections/:slug",
  compare: "/compare",
  blog: "/blog",
  article: "/blog/:id",
} as const;

export const brandPath = (slug: string) => `/brand/${slug}`;
export const modelPath = (slug: string) => `/model/${slug}`;
export const modelCreditPath = (slug: string) => `/model/${slug}/credit`;
export const usedCarPath = (id: string) => `/used/${id}`;
export const programPath = (slug: string) => `/credit/${slug}`;
export const collectionPath = (slug: string) => `/collections/${slug}`;
export const articlePath = (id: string) => `/blog/${id}`;
