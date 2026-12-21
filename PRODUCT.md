# Product

<!-- impeccable:product-schema 1 -->

> Gerado sem entrevista interativa, a partir do próprio repositório (README.md, AGENTS.md, src/data). Tudo abaixo marcado como "inferido" deve ser confirmado pela equipe antes de ser tratado como verdade definitiva.

## Platform

web

## Stack

Astro (site estático/SSR com adaptador Node), Bun, Tailwind CSS 4, Velocity CMS 0.1.0-beta.34 (inferido do package.json e do README).

## Users

- Empresas que buscam consultoria de RH (inferido de AGENTS.md e das páginas de serviço).
- Usuários da equipe PowerRH que editam o site pelo painel `/admin` do Velocity CMS (confirmado pelo README).

## Product

- Site institucional da PowerRH, conduzida por Graciete Corrêa, em português (confirmado pelo AGENTS.md e pelo README).
- Apresenta a empresa, a equipe, os serviços de Advisory e a página de contato (inferido das rotas).
- Dois formulários (contato e oportunidade) que alimentam contatos e oportunidades no CRM interno (confirmado pelo README).
- CTA padrão: "Advisor Estratégico" (confirmado pelo AGENTS.md).
- Termos padronizados: pessoa = Advisor, serviço = Advisory (confirmado pelo AGENTS.md).

## Constraints

- A paleta de cores está resolvida e aprovada em 02/12/2026. Não alterar as cores do site (confirmado pelo AGENTS.md).
- Antes de mexer em qualquer página, ler e atualizar `.MD/CHECKLIST.md` (confirmado pelo AGENTS.md).
- Fontes e estilos locais têm licença registrada em `public/fonts/` (confirmado pelo README).
- Imagens enviadas ao CMS são públicas pela rota `/media` (confirmado pelo README).

## Open decisions

- Revisão do contraste dos textos dourados da paleta aprovada (README).
- Auditoria externa de segurança ainda não contratada (README).
