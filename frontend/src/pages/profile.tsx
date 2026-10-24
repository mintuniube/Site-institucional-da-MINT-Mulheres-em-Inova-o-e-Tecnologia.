import { Link, Navigate } from "react-router-dom";
import { ArrowRight, LogOut } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrackCard } from "@/components/site/cards";
import { DiscordSoon } from "@/components/site/sections";
import { useApi } from "@/hooks/use-api";
import type { Track } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export default function ProfilePage() {
  const { user, ready, logout } = useAuth();
  const { data: tracks } = useApi<Track[]>("/tracks");

  if (!ready) return <div className="container-mint h-96 py-16" />;
  if (!user) return <Navigate to="/entrar" replace />;

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="container-mint py-12 md:py-16">
      <div className="flex flex-col gap-8 rounded-3xl border border-ink/10 bg-surface p-8 md:flex-row md:items-center md:justify-between md:p-10">
        <div className="flex items-center gap-5">
          <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-brand font-display text-2xl font-semibold">{initials}</span>
          <div>
            <p className="font-mono text-xs text-muted-foreground">Membro desde {formatDate(user.createdAt)}</p>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight md:text-4xl">Olá, {user.name.split(" ")[0]}!</h1>
            <div className="mt-3 flex flex-wrap gap-2">
              {user.profile && <Badge>{user.profile}</Badge>}
              {user.role === "ADMIN" && <Badge variant="signal">Admin</Badge>}
              {user.interests.map((i) => (
                <Badge key={i} variant="brand">
                  {i}
                </Badge>
              ))}
            </div>
          </div>
        </div>
        <Button variant="outline" onClick={logout} className="self-start md:self-center">
          <LogOut /> Sair
        </Button>
      </div>

      <section className="mt-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="display-md">Suas trilhas</h2>
          <Link to="/trilhas" className="link-arrow text-sm">
            Ver todas <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {tracks
            ?.filter((t) => t.progress > 0)
            .map((t) => (
              <TrackCard key={t.id} track={t} />
            ))}
        </div>
      </section>

      <section className="mt-16">
        <DiscordSoon />
      </section>
    </div>
  );
}
