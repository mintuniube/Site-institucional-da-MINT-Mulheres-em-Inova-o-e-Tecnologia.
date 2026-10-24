import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAdmin, requireAuth } from "../middleware/auth";
import { HttpError } from "../middleware/errors";

/** Rotas do painel administrativo: relatórios e gestão de notícias e eventos. Todas exigem papel ADMIN. */
export const adminRouter = Router();
adminRouter.use(requireAuth, requireAdmin);

const NEWS_CATEGORIES = ["Tecnologia", "Ciência", "IA", "Comunidade", "MINT", "Oportunidades", "Eventos"] as const;
const EVENT_CATEGORIES = ["Palestra", "Workshop", "Hackathon", "Evento", "Meetup", "Competição", "Comunidade"] as const;
const EVENT_MODES = ["Online", "Presencial", "Híbrido"] as const;

const newsSchema = z.object({
  title: z.string().trim().min(5).max(160),
  excerpt: z.string().trim().min(10).max(400),
  content: z.string().trim().min(20).max(20000),
  category: z.enum(NEWS_CATEGORIES),
  author: z.string().trim().min(2).max(80),
  readMinutes: z.coerce.number().int().min(1).max(60),
  featured: z.boolean().default(false),
  publishedAt: z.coerce.date().optional(),
});

const eventSchema = z
  .object({
    title: z.string().trim().min(5).max(160),
    category: z.enum(EVENT_CATEGORIES),
    startsAt: z.coerce.date(),
    endsAt: z.coerce.date().nullish(),
    location: z.string().trim().min(2).max(120),
    mode: z.enum(EVENT_MODES),
    description: z.string().trim().min(10).max(400),
    details: z.string().trim().min(10).max(20000),
    capacity: z.coerce.number().int().min(1).max(100000).nullish(),
    featured: z.boolean().default(false),
  })
  .refine((e) => !e.endsAt || e.endsAt > e.startsAt, { message: "O fim precisa ser depois do início.", path: ["endsAt"] });

function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/** Gera um slug livre na tabela, acrescentando -2, -3... quando já existir. */
async function uniqueSlug(title: string, exists: (slug: string) => Promise<boolean>) {
  const base = slugify(title) || "item";
  let slug = base;
  for (let n = 2; await exists(slug); n++) slug = `${base}-${n}`;
  return slug;
}

const countBy = <T>(items: T[], key: (item: T) => string) => {
  const map = new Map<string, number>();
  for (const item of items) map.set(key(item), (map.get(key(item)) ?? 0) + 1);
  return [...map.entries()].map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
};

/* -------------------------------- Relatórios -------------------------------- */

adminRouter.get("/reports", async (_req, res) => {
  const now = new Date();
  const [users, news, events, contacts] = await Promise.all([
    prisma.user.findMany({ select: { id: true, name: true, email: true, role: true, createdAt: true }, orderBy: { createdAt: "desc" } }),
    prisma.news.findMany({ omit: { content: true }, orderBy: { publishedAt: "desc" } }),
    prisma.event.findMany({ orderBy: { startsAt: "asc" } }),
    prisma.contactMessage.count(),
  ]);

  const upcoming = events.filter((e) => e.startsAt >= now);
  const monthKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

  res.json({
    totals: {
      users: users.length,
      admins: users.filter((u) => u.role === "ADMIN").length,
      news: news.length,
      featuredNews: news.filter((n) => n.featured).length,
      events: events.length,
      upcomingEvents: upcoming.length,
      pastEvents: events.length - upcoming.length,
      upcomingCapacity: upcoming.reduce((sum, e) => sum + (e.capacity ?? 0), 0),
      contacts,
    },
    newsByCategory: countBy(news, (n) => n.category),
    eventsByCategory: countBy(events, (e) => e.category),
    eventsByMode: countBy(events, (e) => e.mode),
    eventsByMonth: countBy(upcoming, (e) => monthKey(e.startsAt)).sort((a, b) => a.label.localeCompare(b.label)),
    upcomingEvents: upcoming.slice(0, 6),
    recentNews: news.slice(0, 6),
    recentUsers: users.slice(0, 6),
  });
});

/* --------------------------------- Notícias --------------------------------- */

adminRouter.get("/news", async (_req, res) => {
  res.json(await prisma.news.findMany({ orderBy: { publishedAt: "desc" } }));
});

adminRouter.post("/news", async (req, res) => {
  const data = newsSchema.parse(req.body);
  const slug = await uniqueSlug(data.title, async (s) => !!(await prisma.news.findUnique({ where: { slug: s } })));
  const item = await prisma.news.create({ data: { ...data, slug, publishedAt: data.publishedAt ?? new Date() } });
  res.status(201).json(item);
});

adminRouter.put("/news/:id", async (req, res) => {
  const data = newsSchema.parse(req.body);
  const found = await prisma.news.findUnique({ where: { id: req.params.id } });
  if (!found) throw new HttpError(404, "Notícia não encontrada.");
  res.json(await prisma.news.update({ where: { id: found.id }, data: { ...data, publishedAt: data.publishedAt ?? found.publishedAt } }));
});

adminRouter.delete("/news/:id", async (req, res) => {
  const found = await prisma.news.findUnique({ where: { id: req.params.id } });
  if (!found) throw new HttpError(404, "Notícia não encontrada.");
  await prisma.news.delete({ where: { id: found.id } });
  res.status(204).end();
});

/* ---------------------------------- Eventos --------------------------------- */

adminRouter.get("/events", async (_req, res) => {
  res.json(await prisma.event.findMany({ orderBy: { startsAt: "desc" } }));
});

adminRouter.post("/events", async (req, res) => {
  const data = eventSchema.parse(req.body);
  const slug = await uniqueSlug(data.title, async (s) => !!(await prisma.event.findUnique({ where: { slug: s } })));
  const item = await prisma.event.create({ data: { ...data, endsAt: data.endsAt ?? null, capacity: data.capacity ?? null, slug } });
  res.status(201).json(item);
});

adminRouter.put("/events/:id", async (req, res) => {
  const data = eventSchema.parse(req.body);
  const found = await prisma.event.findUnique({ where: { id: req.params.id } });
  if (!found) throw new HttpError(404, "Evento não encontrado.");
  res.json(
    await prisma.event.update({
      where: { id: found.id },
      data: { ...data, endsAt: data.endsAt ?? null, capacity: data.capacity ?? null },
    }),
  );
});

adminRouter.delete("/events/:id", async (req, res) => {
  const found = await prisma.event.findUnique({ where: { id: req.params.id } });
  if (!found) throw new HttpError(404, "Evento não encontrado.");
  await prisma.event.delete({ where: { id: found.id } });
  res.status(204).end();
});
