# Changelog

Todas as alterações relevantes deste projeto serão documentadas neste arquivo.

## [Não publicado]

### Adicionado
- Página inicial em construção em `app/page.js` com contagem ao vivo dos conteúdos publicados no TabNews via API pública (`x-pagination-total-rows`), streaming com `Suspense`, link para o site oficial e estilização com CSS Modules (`app/page.module.css` e `app/globals.css`).
- Ícone SVG da aplicação em `public/icon.svg` configurado no `metadata` em `app/layout.js`.
- Estrutura inicial do projeto com Next.js 16.2.12 (App Router) e deploy na Cloudflare Workers com `vinext`.
