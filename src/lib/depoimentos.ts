// Lista de recomendações na ordem de exibição, com os textos do painel.
import type { Section } from './cms';
import { siteContent } from '../data/siteContent';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
// Número dos campos do painel (quote4, quote3...) na ordem em que aparecem no site.
const ordem = [4, 3, 2, 1, 5, 6, 7, 8, 9];

export function listarDepoimentos({ values }: Section) {
  const originais = siteContent.depoimentos.items;
  return ordem
    .map((n) => {
      const autor = values[`author${n}`] ?? originais[n - 1].author;
      const arquivo = originais.find((item) => item.author === autor)?.photo;
      return {
        n,
        autor,
        frase: (values[`quote${n}`] ?? originais[n - 1].quote).replace(/^[“"]|[”"]$/g, ''),
        // O ícone do LinkedIn no cartão já diz de onde veio a recomendação.
        cargo: (values[`role${n}`] ?? originais[n - 1].role).split(' · ')[0].replace(/ \(CHRO\)$/, ''),
        foto: values[`photo${n}`] ?? (arquivo ? `${base}/${arquivo}` : undefined),
        iniciais: autor.split(' ').slice(0, 2).map((nome) => nome[0]).join(''),
      };
    })
    .filter((item) => item.frase);
}
