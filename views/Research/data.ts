import { IResearchArticle } from "./types";

export const RESEARCH_ARTICLES: IResearchArticle[] = [
  {
    slug: "circle-numbers",
    title: "Circle Numbers",
    description:
      "Uma investigação sobre números, função, tipografia e comportamento no futebol.",
    year: "2026",
    image: "/images/research/pesquisa-1/foto-museu.png",
    componentByLanguage: {
      pt: () => import("../../content/circle-numbers.pt.mdx"),
      en: () => import("../../content/circle-numbers.en.mdx"),
      es: () => import("../../content/circle-numbers.es.mdx"),
    },
  },
  {
    slug: "circle-experimental",
    title: "CIRCLE EXPERIMENTAL 26/2",
    eyebrow: "DELINCUENTE: Bravo – Borracho – Copero",
    description:
      "Uma pesquisa sobre a indumentária gaúcha, seus códigos culturais e a relação entre os valores do homem do campo e a cultura de arquibancada. O texto explora como identidades são construídas, representadas e marginalizadas.",
    year: "2026",
    image: "/images/research/pesquisa-2/P7.PNG",
    componentByLanguage: {
      pt: () => import("../../content/circle-experimental.pt.mdx"),
      en: () => import("../../content/circle-experimental.en.mdx"),
      es: () => import("../../content/circle-experimental.es.mdx"),
    },
  },
];
