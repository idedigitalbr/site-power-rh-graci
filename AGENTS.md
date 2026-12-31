# Site PowerRH — instruções pra qualquer IA que abrir este projeto

Site institucional da PowerRH (Graciete Corrêa), em Astro

## Onde fica cada documento
- `README.md` (raiz): o que é o projeto e como rodar
- `.MD/CHECKLIST.md`: checklist oficial do projeto, o que está feito e o que falta, item por seção
- `.MD/DESIGN-SYSTEM.md`: cores, fontes e regras visuais
- Este `AGENTS.md` fica na raiz porque é onde as IAs (Claude, Codex, Antigravity) procuram ele

## Regras que não mudam
- PALETA: usar só as cores do design system versão 3 (`.MD/DESIGN-SYSTEM.md`), pedido do Will em 30/12/2026. A paleta de 02/12/2026 foi substituída
- Padrão de termos: pessoa = Advisor, serviço = Advisory, CTA = "Falar com a especialista"
- Antes de mexer em qualquer página, ler o `.MD/CHECKLIST.md` e marcar nele o que foi feito

## Responsáveis
- Edmundo: líder da equipe, valida texto, metodologia e conteúdo de negócio
- Will (Willzada): programador, executa o site
- Graciete: cliente, só entra no que só ela pode fazer (foto dela, vídeo dela, material pessoal dela)

- O CMS é o EmDash rodando em Cloudflare (Workers, D1 e R2). Regra: o que não roda na Cloudflare não se usa no localhost (nada de Bun, adaptador Node ou SQLite solto). Use npm. Campos ficam em `seed/seed.json`, a ligação com os componentes em `src/lib/cms.ts`.
