import { defineCollection, z } from 'astro:content';

const noticias = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    cover: z.string().optional(),
    boletim_pdf: z.string().optional(),
  }),
});

const documentos = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    year: z.string(),
    type: z.string(),
    date: z.string(),
    keywords: z.string(),
    pdf_file: z.string(),
  }),
});

const agenda = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    datetime_label: z.string(),
    sort_date: z.string(),
    location: z.string(),
    description: z.string(),
  }),
});

const membros = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    sector: z.string(),
    photo: z.string().optional(),
    contact: z.string(),
    descricao: z.string().optional(),
  }),
});

const galeria = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    sort_date: z.string(),
    category: z.string(),
    description: z.string(),
    photos: z.array(
      z.object({
        image: z.string().optional(),
        youtube_url: z.string().optional(),
        caption: z.string().optional(),
      })
    ),
  }),
});

const campanha = defineCollection({
  type: 'data',
  schema: z.object({
    axis: z.string(),
    claim: z.string(),
    company_response: z.string(),
    status: z.enum(['Em Negociação', 'Avanço Parcial', 'Conquistado', 'Recusado pela Empresa']),
  }),
});

const faq = defineCollection({
  type: 'data',
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    topic: z.string(),
  }),
});

const convenios = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    category: z.string(),
    benefit: z.string(),
    contact: z.string(),
  }),
});

const memorial = defineCollection({
  type: 'data',
  schema: z.object({
    name: z.string(),
    photo: z.string().optional(),
    period: z.string().optional(),
    birth_date: z.string().optional(),
    death_date: z.string().optional(),
    sector: z.string().optional(),
    description: z.string(),
    sort_order: z.number().optional(),
  }),
});

export const collections = { noticias, documentos, agenda, membros, galeria, campanha, faq, convenios, memorial };
