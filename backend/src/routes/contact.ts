import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAdmin, requireAuth } from "../middleware/auth";

export const contactRouter = Router();

const CONTACT_TYPES = [
  "Quero participar",
  "Empresa",
  "Escola",
  "Parceria",
  "Evento",
  "Palestra",
  "MINT Labs",
  "Outro",
] as const;

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email(),
  organization: z.string().trim().max(120).optional(),
  type: z.enum(CONTACT_TYPES),
  message: z.string().trim().min(10).max(4000),
});

contactRouter.post("/", async (req, res) => {
  const data = contactSchema.parse(req.body);
  const saved = await prisma.contactMessage.create({
    data: { ...data, organization: data.organization || null },
    select: { id: true, createdAt: true },
  });
  res.status(201).json({ ok: true, ...saved });
});

contactRouter.get("/", requireAuth, requireAdmin, async (_req, res) => {
  res.json(await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } }));
});
