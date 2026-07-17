import { defineCollection, z } from 'astro:content';

const modules = defineCollection({
  type: 'content',
  schema: z.object({
    id: z.string(),
    number: z.number(),
    title: z.string(),
    subtitle: z.string(),
    load: z.number().min(1).max(5),
    duration_min: z.number(),
    prereqs: z.array(z.string()).default([]),
    skills: z.array(z.string()),
    hook: z.string().optional(),
    status: z.enum(['ready', 'stub']).default('stub'),
  }),
});

export const collections = { modules };
