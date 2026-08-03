/* ============================================================
   CONTEÚDO DO SITE — Nutri Company Nutrição Esportiva
   Edite aqui textos, categorias, depoimentos e contatos.
   ============================================================ */

export const site = {
  name: "Nutri Company",
  tagline: "Nutrição Esportiva",
  city: "Florianópolis",
  neighborhood: "Trindade",
  // Coloque o número real com DDI/DDD (só dígitos) para o link do WhatsApp
  whatsapp: "5548999990000",
  whatsappLabel: "(48) 99999-0000",
  instagram: "https://www.instagram.com/nutricompany",
  instagramHandle: "@nutricompany",
  linktree: "https://linktr.ee/nutricompany",
  address: "Rua Lauro Linhares, Trindade — Florianópolis/SC",
  hours: "Seg a Sex 9h–19h · Sáb 9h–13h",
  // Embed do Google Maps (Trindade, Florianópolis)
  mapEmbed:
    "https://www.google.com/maps?q=Trindade,+Florian%C3%B3polis+-+SC&output=embed",
} as const;

/** Mensagem padrão do WhatsApp (encode aplicado no componente). */
export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const differentials = [
  {
    icon: "ShieldCheck",
    title: "Marcas de procedência",
    text: "Trabalhamos apenas com fabricantes registrados e distribuidores oficiais — nacionais e importados. Nada de falsificação.",
  },
  {
    icon: "BadgeCheck",
    title: "Qualidade e confiabilidade",
    text: "Lotes conferidos, validade em dia e armazenamento correto. Você leva o que realmente rende resultado.",
  },
  {
    icon: "Users",
    title: "Atendimento especializado",
    text: "Nossa equipe entende de treino. Montamos a combinação certa de suplementos para o seu objetivo.",
  },
  {
    icon: "Store",
    title: "Retirada na loja ou entrega",
    text: "Retire na hora na Trindade ou receba em Florianópolis. Rápido, prático e sem enrolação.",
  },
] as const;

export type Category = {
  slug: string;
  name: string;
  blurb: string;
  accent?: boolean;
};

export const categories: Category[] = [
  {
    slug: "whey-protein",
    name: "Whey Protein",
    blurb: "Concentrado, isolado e hidrolisado para recuperação e ganho muscular.",
    accent: true,
  },
  {
    slug: "creatina",
    name: "Creatina",
    blurb: "Monohidratada e creapure para força, potência e volume.",
    accent: true,
  },
  {
    slug: "pre-treino",
    name: "Pré-treino",
    blurb: "Energia, foco e bomba muscular para treinos intensos.",
  },
  {
    slug: "aminoacidos",
    name: "Aminoácidos · BCAA · Glutamina",
    blurb: "Recuperação, anticatabolismo e suporte imunológico.",
  },
  {
    slug: "hipercalorico",
    name: "Hipercalórico / Massa",
    blurb: "Calorias limpas para quem precisa ganhar massa e peso.",
  },
  {
    slug: "termogenicos",
    name: "Termogênicos",
    blurb: "Aceleração do metabolismo e apoio na definição.",
  },
  {
    slug: "vegan-protein",
    name: "Vegan Protein",
    blurb: "Proteína vegetal de ervilha, arroz e blends — sem lactose.",
  },
  {
    slug: "beef-protein",
    name: "Beef Protein",
    blurb: "Proteína da carne, alta absorção e zero lactose.",
  },
  {
    slug: "colageno",
    name: "Colágeno",
    blurb: "Verisol e peptídeos para pele, articulações e recuperação.",
  },
  {
    slug: "vitaminas",
    name: "Vitaminas e Minerais",
    blurb: "Multivitamínicos, ômega-3, magnésio e ZMA.",
  },
  {
    slug: "barras-snacks",
    name: "Barras e Snacks Proteicos",
    blurb: "Praticidade proteica para o dia a dia e o pós-treino.",
  },
  {
    slug: "combos",
    name: "Combos & Kits",
    blurb: "Monte seu kit de treino com desconto progressivo.",
  },
];

export const brands = [
  "Growth",
  "Max Titanium",
  "Integralmédica",
  "Dux Nutrition",
  "Black Skull",
  "Probiótica",
  "Optimum Nutrition",
  "Dymatize",
  "Atlhetica",
  "New Millen",
];

export const testimonials = [
  {
    name: "Rafael Menezes",
    role: "Crossfit · Trindade",
    stars: 5,
    text: "Melhor loja de suplemento de Floripa. Produto original, preço justo e o pessoal sabe indicar o que serve pro meu treino.",
  },
  {
    name: "Juliana Prado",
    role: "Corrida de rua",
    stars: 5,
    text: "Atendimento nota 10. Me ajudaram a montar a suplementação pra maratona e o resultado apareceu nas provas.",
  },
  {
    name: "Diego Salles",
    role: "Musculação",
    stars: 5,
    text: "Compro whey e creatina aqui há mais de um ano. Sempre com procedência e entrega rápida na Trindade.",
  },
  {
    name: "Camila Rocha",
    role: "Vida fitness",
    stars: 5,
    text: "Amei o atendimento e a variedade. Tem vegan protein de verdade, o que é raro. Recomendo demais!",
  },
];

export const stats = [
  { value: "4.9", label: "Avaliação média", suffix: "★" },
  { value: "+8", label: "Anos de mercado" },
  { value: "+40", label: "Marcas parceiras" },
  { value: "100%", label: "Produtos originais" },
];
