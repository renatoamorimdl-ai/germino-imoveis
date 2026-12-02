import { getCollection, type CollectionEntry } from 'astro:content';
import site from '../data/site.json';

export type Imovel = CollectionEntry<'imoveis'>;

export const TIPOS: Record<string, string> = {
  apartamento: 'Apartamento', casa: 'Casa', cobertura: 'Cobertura', terreno: 'Terreno',
  comercial: 'Ponto comercial', sala: 'Sala', galpao: 'Galpão', chacara: 'Chácara',
};

export const STATUS: Record<string, string> = {
  disponivel: 'Disponível', reservado: 'Reservado', vendido: 'Vendido', alugado: 'Alugado',
};

/** Todos os imóveis, os disponíveis primeiro e depois os mais recentes. */
export async function getImoveis({ incluirFechados = true } = {}) {
  const todos = await getCollection('imoveis');
  const ordem = { disponivel: 0, reservado: 1, vendido: 2, alugado: 2 } as const;
  return todos
    .filter((i) => incluirFechados || ['disponivel', 'reservado'].includes(i.data.status))
    .sort((a, b) => ordem[a.data.status] - ordem[b.data.status] || b.data.data.valueOf() - a.data.data.valueOf());
}

export const brl = (v: number) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

export const precoLabel = (i: Imovel) => brl(i.data.preco) + (i.data.finalidade === 'aluguel' ? '/mês' : '');

export function whatsappLink(i?: Imovel, pagina?: string) {
  const texto = i
    ? `Olá! Tenho interesse no imóvel ${i.data.codigo} – ${i.data.titulo}. ${pagina ?? ''}`.trim()
    : `Olá! Vim pelo site da ${site.nome} e gostaria de mais informações.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;
}

export const capa = (i: Imovel) => i.data.fotos[0] ?? '/sem-foto.svg';
