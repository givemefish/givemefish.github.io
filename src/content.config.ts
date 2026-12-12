import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    threads: z.string().optional(),
    originalUrl: z.string().optional(),
    description: z.string().optional(),
  }),
});

const original = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/original" }),
  schema: z.object({
    title: z.string(),
    source: z.string(),
    sourceUrl: z.string().optional(),
    post: z.string(),
  }),
});

export const collections = { blog, original };
