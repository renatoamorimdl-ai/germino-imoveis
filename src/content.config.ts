import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada imóvel é um arquivo Markdown em src/content/imoveis/, criado e editado pelo painel /admin.
const imoveis = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/imoveis' }),
  schema: z.object({
    titulo: z.string(),
    codigo: z.string(),
    status: z.enum(['disponivel', 'reservado', 'vendido', 'alugado']).default('disponivel'),
    finalidade: z.enum(['venda', 'aluguel']),
    tipo: z.enum(['apartamento', 'casa', 'cobertura', 'terreno', 'comercial', 'sala', 'galpao', 'chacara']),
    preco: z.number(),
    condominio: z.number().optional(),
    iptu: z.number().optional(),
    bairro: z.string(),
    cidade: z.string(),
    estado: z.string().default('MG'),
    endereco: z.string().optional(),
    cep: z.string().optional(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    area: z.number().optional(),
    quartos: z.number().default(0),
    suites: z.number().default(0),
    banheiros: z.number().default(0),
    vagas: z.number().default(0),
    destaque: z.boolean().default(false),
    fotos: z.array(z.string()).default([]),
    caracteristicas: z.array(z.string()).default([]),
    data: z.coerce.date(),
  }),
});

export const collections = { imoveis };
