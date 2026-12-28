import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const source = z.object({
  title: z.string(),
  /** Who wrote or published it. */
  by: z.string().optional(),
  url: z.url().optional(),
  /** What the article took from it. */
  note: z.string().optional(),
});

const base = {
  title: z.string(),
  summary: z.string(),
  draft: z.boolean().default(true),
  date: z.date().optional(),
};

/** Drafts can be half finished. Anything published has to have these fields. */
const required =
  (...fields: string[]) =>
  (entry: Record<string, unknown>, ctx: z.RefinementCtx) => {
    if (entry.draft) return;
    for (const field of fields) {
      const value = entry[field];
      if (value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) {
        ctx.addIssue({ code: 'custom', path: [field], message: `"${field}" is needed before draft can be false` });
      }
    }
  };

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z
    .strictObject({ ...base, sources: z.array(source).default([]) })
    .superRefine(required('date', 'sources')),
});

const experiments = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiments' }),
  schema: z
    .strictObject({
      ...base,
      question: z.string().optional(),
      didntWork: z.string().optional(),
      demo: z.url().optional(),
      code: z.url().optional(),
    })
    .superRefine(required('date', 'question', 'didntWork', 'code')),
});

export const collections = { articles, experiments };
