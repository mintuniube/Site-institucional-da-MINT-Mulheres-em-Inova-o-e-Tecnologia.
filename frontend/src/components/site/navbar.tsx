import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./logo";
import { NAV_LINKS } from "@/lib/content";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { user } = useAuth();

  useEffect(() => setOpen(false), [pathname]);

  const initials = user?.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/8 bg-base">
      <div className="container-mint flex h-16 items-center justify-between gap-6 lg:h-[72px]">
        <Link to="/" aria-label="MINT, página inicial" className="rounded-lg transition-opacity hover:opacity-80">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "relative px-3 py-2 font-display text-[15px] font-semibold text-ink/60 transition-colors hover:text-ink",
                      "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:after:scale-x-50",
                      isActive && "text-ink after:scale-x-100 hover:after:scale-x-100",
                      link.to === "/labs" && "text-cyan after:bg-cyan hover:text-cyan",
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {user?.role === "ADMIN" && (
            <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
              <Link to="/admin">Dashboard</Link>
            </Button>
          )}
          {user ? (
            <Link
              to="/perfil"
              className="hidden items-center gap-2 rounded-sm border border-ink/10 py-1 pr-3 pl-1 text-sm font-medium transition-colors hover:border-ink/30 sm:inline-flex"
            >
              <span className="grid size-7 place-items-center rounded-sm bg-brand font-mono text-[11px] font-semibold text-white">
                {initials}
              </span>
              {user.name.split(" ")[0]}
            </Link>
          ) : (
            <Button asChild variant="brand" size="sm" className="hidden sm:inline-flex">
              <Link to="/entrar">
                Entrar na comunidade
                <ArrowUpRight />
              </Link>
            </Button>
          )}

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Abrir menu">
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-grid-dark">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Navegação principal do site da MINT</SheetDescription>
              <div className="flex h-16 items-center px-6">
                <Logo tone="light" />
              </div>
              <nav aria-label="Principal (mobile)" className="flex-1 overflow-y-auto px-4 pt-6">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((link, i) => (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.to === "/"}
                        className={({ isActive }) =>
                          cn(
                            "flex items-baseline gap-4 rounded-xl px-3 py-3 font-display text-2xl font-medium tracking-tight text-paper/70 transition-colors hover:bg-paper/5 hover:text-paper",
                            isActive && "text-brand",
                          )
                        }
                      >
                        <span className="font-mono text-[11px] text-paper/30">{String(i + 1).padStart(2, "0")}</span>
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="border-t border-paper/10 p-6">
                {user ? (
                  <div className="space-y-3">
                    {user.role === "ADMIN" && (
                      <Button asChild variant="brand" size="lg" className="w-full">
                        <Link to="/admin">Dashboard</Link>
                      </Button>
                    )}
                    <Button asChild variant="outline-light" size="lg" className="w-full">
                      <Link to="/perfil">Meu perfil</Link>
                    </Button>
                  </div>
                ) : (
                  <Button asChild variant="brand" size="lg" className="w-full">
                    <Link to="/entrar">
                      Entrar na comunidade
                      <ArrowUpRight />
                    </Link>
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
