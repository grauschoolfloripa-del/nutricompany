# Nutri Company — Nutrição Esportiva

Site institucional/vitrine imersivo para a **Nutri Company** (loja de suplementos esportivos — Florianópolis / Trindade).

## Stack

- **React + TypeScript + Vite + Tailwind CSS**
- **Framer Motion** — reveals, stagger, microinterações
- **GSAP + ScrollTrigger** — parallax e efeitos ligados ao scroll
- **Lenis** — smooth scroll global
- **React Three Fiber + drei** — potes de suplemento 3D (giram no hover)
- **lucide-react** — ícones

## Rodar localmente

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build && npm run preview
```

## Onde colocar seus vídeos do Google Flow

Veja [`public/videos/README.md`](public/videos/README.md). Resumo:

- `public/videos/hero.mp4` → fundo da seção Hero
- `public/videos/whey.mp4` → destaque Whey (vídeo fixo/pinned)
- `public/videos/creatina.mp4` → destaque Creatina (vídeo fixo/pinned)

## Estrutura das seções (`src/`)

| Ordem | Arquivo                          | Seção                                   |
| ----- | -------------------------------- | --------------------------------------- |
| 1     | `sections/Hero.tsx`              | Hero com vídeo + parallax               |
| 2     | `sections/Differentials.tsx`     | Diferenciais (stagger)                  |
| 3     | `sections/Categories.tsx`        | Categorias com potes 3D                 |
| 4     | `sections/WheyFeature.tsx`       | Destaque Whey (vídeo pinned)            |
| 5     | `sections/CreatineFeature.tsx`   | Destaque Creatina (partículas + pinned) |
| 6     | `sections/Brands.tsx`            | Carrossel de marcas                     |
| 7     | `sections/Testimonials.tsx`      | Depoimentos 4,9★                        |
| 8     | `sections/Location.tsx`          | Mapa + contato                          |
| 9     | `sections/Footer.tsx`            | Rodapé                                   |

## Editar conteúdo

Todo o texto, categorias, marcas, depoimentos e contatos ficam em
[`src/data/site.ts`](src/data/site.ts). **Atualize o número do WhatsApp,
endereço e redes sociais lá.**

## Personalização rápida

- **Cor de destaque:** variável `--primary` em `src/styles/index.css` (hoje verde-limão neon `#b8ff2e`).
- **Fontes:** Anton (títulos) + Inter (corpo), carregadas em `index.html`.
