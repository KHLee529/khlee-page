import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.string().default('Uncategorized'),
    series: z.string().optional()
  })
});

const resume = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/resume" }),
  schema: z.object({
    education: z.array(z.object({
      school: z.string(),
      degree: z.string(),
      startDate: z.string(),
      endDate: z.string(),
      description: z.string().optional(),
      link: z.string().url().optional()
    })).default([]),
    experience: z.array(z.object({
      company: z.string(),
      position: z.string(),
      startDate: z.string(),
      endDate: z.string(),
      description: z.array(z.string()).default([]),
      link: z.string().url().optional()
    })).default([]),
    projects: z.array(z.object({
      name: z.string(),
      role: z.string(),
      startDate: z.string(),
      endDate: z.string(),
      description: z.array(z.string()).default([]),
      link: z.string().url().optional()
    })).default([]),
    skills: z.array(z.string()).default([]),
    languages: z.array(z.string()).default([])
  })
});

export const collections = { blog, resume };
