import { Router } from "express";
import { prisma } from "../lib/prisma";
import { HttpError } from "../middleware/errors";

export const contentRouter = Router();

const str = (v: unknown) => (typeof v === "string" && v.length > 0 ? v : undefined);
const limit = (v: unknown) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? Math.min(n, 100) : undefined;
};

contentRouter.get("/news", async (req, res) => {
  const items = await prisma.news.findMany({
    where: { category: str(req.query.category) },
    orderBy: { publishedAt: "desc" },
    take: limit(req.query.limit),
    omit: { content: true },
  });
  res.json(items);
});

contentRouter.get("/news/:slug", async (req, res) => {
  const item = await prisma.news.findUnique({ where: { slug: req.params.slug } });
  if (!item) throw new HttpError(404, "Notícia não encontrada.");
  const related = await prisma.news.findMany({
    where: { NOT: { id: item.id } },
    orderBy: { publishedAt: "desc" },
    take: 3,
    omit: { content: true },
  });
  res.json({ ...item, related });
});

contentRouter.get("/events", async (req, res) => {
  const upcoming = req.query.upcoming === "true";
  const items = await prisma.event.findMany({
    where: {
      category: str(req.query.category),
      ...(upcoming ? { startsAt: { gte: new Date() } } : {}),
    },
    orderBy: { startsAt: "asc" },
    take: limit(req.query.limit),
  });
  res.json(items);
});

contentRouter.get("/events/:slug", async (req, res) => {
  const item = await prisma.event.findUnique({ where: { slug: req.params.slug } });
  if (!item) throw new HttpError(404, "Evento não encontrado.");
  res.json(item);
});

contentRouter.get("/tracks", async (_req, res) => {
  res.json(await prisma.track.findMany({ orderBy: { order: "asc" } }));
});

contentRouter.get("/tracks/:slug", async (req, res) => {
  const item = await prisma.track.findUnique({ where: { slug: req.params.slug } });
  if (!item) throw new HttpError(404, "Trilha não encontrada.");
  res.json(item);
});

contentRouter.get("/projects", async (req, res) => {
  const items = await prisma.project.findMany({
    where: req.query.labs === "true" ? { fromLabs: true } : {},
    orderBy: { stars: "desc" },
    take: limit(req.query.limit),
  });
  res.json(items);
});

contentRouter.get("/stats", async (_req, res) => {
  const [members, events, projects, tracks] = await Promise.all([
    prisma.user.count(),
    prisma.event.count(),
    prisma.project.count(),
    prisma.track.count(),
  ]);
  res.json({ members, events, projects, tracks });
});
