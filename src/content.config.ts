import { defineCollection, z } from 'astro:content';

const news = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.string().or(z.date()),
    author: z.string(),
    summary: z.string(),
    topics: z.array(z.string()).default([]),
    sources: z.array(z.string()).min(1, 'At least one source link is required'),
    weekly: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const publications = defineCollection({
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()).min(1),
    type: z.enum(['journal', 'conference', 'preprint', 'report']),
    venue: z.string(),
    year: z.number(),
status: z.string().optional(),
    doi: z.string().optional(),
    pdf: z.string().optional(),
    code: z.string().optional(),
    bibtex: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const updates = defineCollection({
  schema: z.object({
    date: z.string().or(z.date()),
    type: z.enum(['session', 'paper-accepted', 'award', 'announcement']),
    title: z.string(),
    text: z.string(),
    link: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  schema: z.object({
    title: z.string(),
    question: z.string(),
    area: z.string(),
    members: z.array(z.string()).default([]),
    status: z.enum(['ongoing', 'completed']),
    start: z.string(),
    links: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const blogs = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.string().or(z.date()),
    author: z.string(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const team = defineCollection({
  schema: z.object({
    name: z.string(),
    group: z.enum(['advisors', 'project-administrators', 'senior-research-associates', 'research-students', 'academic-collaborators']),
    role: z.string(),
    affiliation: z.string(),
    interests: z.array(z.string()).default([]),
    photo: z.string().optional(),
    links: z.array(z.string()).default([]),
    order: z.number().default(0),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news, publications, updates, projects, blogs, team };
