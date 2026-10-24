import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { signToken } from "../lib/jwt";
import { requireAuth } from "../middleware/auth";
import { HttpError } from "../middleware/errors";

export const authRouter = Router();

const publicUser = {
  id: true,
  name: true,
  email: true,
  role: true,
  profile: true,
  interests: true,
  createdAt: true,
} as const;

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().transform((v) => v.toLowerCase()),
  password: z.string().min(8).max(128),
  profile: z.string().max(40).optional(),
  interests: z.array(z.string().max(40)).max(12).default([]),
});

const loginSchema = z.object({
  email: z.email().transform((v) => v.toLowerCase()),
  password: z.string().min(1),
});

authRouter.post("/register", async (req, res) => {
  const data = registerSchema.parse(req.body);
  const exists = await prisma.user.findUnique({ where: { email: data.email } });
  if (exists) throw new HttpError(409, "Este e-mail já faz parte da comunidade.");

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      profile: data.profile,
      interests: data.interests,
      passwordHash: await bcrypt.hash(data.password, 10),
    },
    select: publicUser,
  });

  res.status(201).json({ token: signToken({ sub: user.id, role: user.role }), user });
});

authRouter.post("/login", async (req, res) => {
  const { email, password } = loginSchema.parse(req.body);
  const found = await prisma.user.findUnique({ where: { email } });
  if (!found || !(await bcrypt.compare(password, found.passwordHash))) {
    throw new HttpError(401, "E-mail ou senha incorretos.");
  }
  const user = await prisma.user.findUniqueOrThrow({ where: { id: found.id }, select: publicUser });
  res.json({ token: signToken({ sub: user.id, role: user.role }), user });
});

authRouter.get("/me", requireAuth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.auth!.sub }, select: publicUser });
  if (!user) throw new HttpError(404, "Usuário não encontrado.");
  res.json({ user });
});
