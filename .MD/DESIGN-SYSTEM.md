# PowerRH — Design system

**Versão 3 (30/12/2026).** Vale para o site inteiro. Substitui a versão 2 (Inter e dourado `#C88A3B`), que está no histórico do Git. A página `/design-system` mostra as peças reais.

## Onde fica
- `src/styles/nova.css`: cores, fontes, temas e peças comuns.
- `src/components/ui/`: `Cta` (botão), `Icone`, `Selo`, `Emblema` (linhas do fundo), `Recorte` (onda com seta entre seções), `Faixa` (barra de palavras).
- `public/assets/css/`: estilos antigos, ainda usados no miolo das páginas internas.

## Cores
| Nome | Valor | Uso |
| :--- | :--- | :--- |
| `--marinho` | `#071b28` | fundos escuros, botões, barra do rodapé |
| `--marinho-2` | `#102c3d` | formulário, faixa |
| `--tinta` | `#132b39` | títulos |
| `--texto` | `#485861` | textos |
| `--ouro` | `#ebc58d` | destaque sobre fundo escuro |
| `--ouro-escuro` | `#915f28` | destaque sobre fundo claro |
| `--creme` | `#f9f5ed` | fundos claros |

## Tipografia
- Títulos: **Lora** 700 no título principal da Home e 600 nos títulos de seção e de card, com o trecho de destaque em itálico dourado (`.titulo` e `<em>`). Só a primeira letra em maiúscula.
- **DM Sans**: textos 400, apoio 400 ou 500, botões, chapéus e palavras de destaque 600. Chapéu em caixa alta (`.chapeu`).
- Botão de contato: "Falar com a especialista", sem caixa alta. Ele abre o pré-formulário.
- Títulos com poucas linhas, inclusive no celular.

## Tamanhos
As medidas são em `rem`. A partir de 1024 px o `rem` acompanha a largura da tela (16 px em 1536, 20 px em 1920), então a composição mantém a proporção da referência. Abaixo de 1024 px vale o layout de celular e tablet.

## Tema claro e escuro (Home)
O carrossel do topo tem dois slides, e cada um muda a página inteira: `data-tema="claro"` ou `"escuro"` em `.nh`. As cores de cada tema são variáveis em `nova.css`. `/?tema=escuro` abre direto na versão escura. Sobre e Pessoas usam o tema claro; Advisory e Processos, o escuro.

## Páginas de soluções
Estilos em `src/styles/solucoes.css` (`.slc-*`), peças em `src/components/servicos/` e textos e fotos de reserva em `src/data/solucoesContent.ts`. As seções alternam fundo creme, marinho e dourado, e cada página tem uma composição própria.

**Regra (31/12/2026):** "Para quem é" é sempre a terceira seção, contando o topo (topo, "Quando investir em…", "Para quem é"), com um card por público (`SolPublico.astro`). Vale também para páginas de soluções novas.

## Movimento
- `src/styles/movimento.css`: hover, clique, abrir e fechar, troca de página e profundidade. `src/scripts/movimento.ts`: entrada pela rolagem e contadores. `src/scripts/autoplay.ts`: relógio dos carrosséis.
- Animar só `opacity`, `translate`, `scale` e `rotate`. Card novo entra nas listas de seletores desses arquivos.
- Animação contínua só roda com o elemento na tela. No celular as entradas são mais simples.
- Com "menos movimento" ligado no sistema, sobram os fades; os carrosséis continuam trocando.
- No modo de edição do painel a página fica parada.

## Conteúdo
Textos e fotos vêm do painel. Os valores de reserva ficam em `src/data/homeContent.ts` e as fotos em `public/assets/imagens-diversas/nova-home/`. Em um site já configurado, `npm run nova-home` cria os campos, envia as fotos e troca os textos que ninguém editou.
