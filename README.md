# Tatiana Massage Healing — Landing Page

Landing page em React + Vite para divulgar os serviços de massoterapia da Tatiana Amaral em Copacabana/RJ.

## Tecnologias

- React 18 com TypeScript
- Vite 5
- Tailwind CSS 3 (com preset de animações)
- Radix UI (accordion) e utilitários shadcn (botões/cartões)

## Como rodar localmente

```powershell
git clone <URL_DO_REPO>
cd tatiana-massage-healing-37251-95521-06631
npm install
npm run dev
```

O servidor padrão sobe em `http://localhost:5173`. Ajuste a porta com `--host`/`--port` caso necessário.

## Scripts úteis

- `npm run dev` — modo desenvolvimento com HMR.
- `npm run build` — build de produção em `dist/`.
- `npm run preview` — serve o build para validação local.
- `npm run lint` — roda o ESLint na base.

## Estrutura de pastas

- `src/components` — componentes reutilizáveis da landing.
- `src/pages` — páginas roteadas (`Index`, `BlogList`, `BlogPost1`, `BlogPost2`, `NotFound`).
- `src/assets` — imagens otimizadas.
- `public` — estáticos públicos (favicon, robots).

## Build e deploy

Gere o bundle com `npm run build`. O resultado em `dist/` pode ser publicado em qualquer serviço estático (Vercel, Netlify, Cloudflare Pages, etc.).

Para configurar SEO/OG, ajuste os metadados em `index.html`. Imagens mais leves (WebP/AVIF) melhoram o desempenho em produção.
