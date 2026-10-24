const BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");
const TOKEN_KEY = "mint.token";

export type News = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readMinutes: number;
  featured: boolean;
  publishedAt: string;
};
export type NewsDetail = News & { content: string; related: News[] };

export type MintEvent = {
  id: string;
  slug: string;
  title: string;
  category: string;
  startsAt: string;
  endsAt: string | null;
  location: string;
  mode: string;
  description: string;
  details: string;
  capacity: number | null;
  featured: boolean;
};

export type Track = {
  id: string;
  slug: string;
  title: string;
  level: string;
  durationHours: number;
  description: string;
  progress: number;
  steps: string[];
  /* Campos de apresentação: vêm só do conteúdo de demonstração por enquanto. */
  emoji?: string;
  tags?: string[];
  weeks?: number;
  members?: number;
  popularity?: number;
};

export type Project = {
  id: string;
  slug: string;
  name: string;
  description: string;
  language: string;
  tags: string[];
  stars: number;
  repoUrl: string;
  status: string;
  fromLabs: boolean;
  /* Campo de apresentação: vem só do conteúdo de demonstração por enquanto. */
  members?: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: "USER" | "ADMIN";
  profile: string | null;
  interests: string[];
  createdAt: string;
};

export type NewsInput = {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  readMinutes: number;
  featured: boolean;
  publishedAt?: string;
};
export type NewsFull = News & { content: string };

export type EventInput = {
  title: string;
  category: string;
  startsAt: string;
  endsAt: string | null;
  location: string;
  mode: string;
  description: string;
  details: string;
  capacity: number | null;
  featured: boolean;
};

type Count = { label: string; count: number };
export type Reports = {
  totals: {
    users: number;
    admins: number;
    news: number;
    featuredNews: number;
    events: number;
    upcomingEvents: number;
    pastEvents: number;
    upcomingCapacity: number;
    contacts: number;
  };
  newsByCategory: Count[];
  eventsByCategory: Count[];
  eventsByMode: Count[];
  eventsByMonth: Count[];
  upcomingEvents: MintEvent[];
  recentNews: News[];
  recentUsers: Pick<User, "id" | "name" | "email" | "role" | "createdAt">[];
};

export type Stats = { members: number; events: number; projects: number; tracks: number };

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public fields?: Record<string, string[]>,
  ) {
    super(message);
  }
}

export const tokenStore = {
  get: () => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  set: (token: string | null) => {
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* armazenamento indisponível: sessão dura só enquanto a aba estiver aberta */
    }
  },
};

export async function api<T>(path: string, init: { method?: string; body?: unknown; auth?: boolean } = {}): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (init.body !== undefined) headers["Content-Type"] = "application/json";
  const token = init.auth ? tokenStore.get() : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method: init.method ?? "GET",
      headers,
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    });
  } catch {
    throw new ApiError(0, "Não foi possível conectar à API da MINT.");
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data.error ?? "Algo deu errado.", data.fields);
  return data as T;
}
