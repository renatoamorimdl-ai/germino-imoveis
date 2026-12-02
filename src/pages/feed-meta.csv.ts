import type { APIRoute } from 'astro';
import { getImoveis, TIPOS } from '../lib/imoveis';

/**
 * Feed de catálogo "Home listings" do Meta (anúncios dinâmicos de imóveis).
 * Atualiza sozinho a cada publicação no painel: vendidos/alugados saem do feed.
 * No Gerenciador de Comércio: Catálogo > Fontes de dados > Feed programado > URL: https://SEU-SITE/feed-meta.csv
 */
const PROPERTY_TYPE: Record<string, string> = {
  apartamento: 'apartment', cobertura: 'apartment', casa: 'house', terreno: 'land',
  comercial: 'other', sala: 'other', galpao: 'other', chacara: 'house',
};

const esc = (v: unknown) => {
  const s = v === undefined || v === null ? '' : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const stripMd = (s: string) => s.replace(/[#*_>`\[\]()!-]/g, ' ').replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async ({ site }) => {
  const imoveis = await getImoveis({ incluirFechados: false });
  const header = [
    'home_listing_id', 'name', 'availability', 'listing_type', 'property_type', 'description', 'price',
    'url', 'image[0].url', 'image[1].url', 'image[2].url', 'image[3].url', 'image[4].url',
    'address.addr1', 'address.city', 'address.region', 'address.country', 'address.postal_code',
    'neighborhood[0]', 'latitude', 'longitude', 'num_beds', 'num_baths', 'area_size', 'area_unit',
  ];
  const rows = imoveis.map((i) => {
    const d = i.data;
    const abs = (p: string) => new URL(p, site).href;
    const fotos = Array.from({ length: 5 }, (_, n) => (d.fotos[n] ? abs(d.fotos[n]) : ''));
    const venda = d.finalidade === 'venda';
    return [
      d.codigo,
      d.titulo,
      d.status === 'reservado' ? 'sale_pending' : venda ? 'for_sale' : 'for_rent',
      venda ? 'for_sale_by_agent' : 'for_rent_by_agent',
      PROPERTY_TYPE[d.tipo] ?? 'other',
      stripMd(`${TIPOS[d.tipo]} em ${d.bairro}, ${d.cidade}. ${i.body ?? ''}`).slice(0, 4900),
      `${d.preco} BRL`,
      abs(`/imoveis/${i.id}`),
      ...fotos,
      d.endereco ?? d.bairro,
      d.cidade,
      d.estado,
      'Brazil',
      d.cep ?? '',
      d.bairro,
      d.latitude ?? '',
      d.longitude ?? '',
      d.quartos,
      d.banheiros,
      d.area ?? '',
      d.area ? 'sq_m' : '',
    ].map(esc).join(',');
  });
  return new Response([header.join(','), ...rows].join('\n'), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8' },
  });
};
