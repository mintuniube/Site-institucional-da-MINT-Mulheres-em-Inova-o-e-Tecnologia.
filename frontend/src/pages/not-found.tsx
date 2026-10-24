import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <section className="container-mint flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="font-mono text-sm text-brand-strong">erro 404 · experimento não encontrado</p>
      <h1 className="display-xl mt-6">Hipótese refutada.</h1>
      <p className="mt-6 max-w-lg text-lg text-muted-foreground">
        A página que você procurou não existe (ainda). Mas isso também é um resultado. Volte e tente outro caminho.
      </p>
      <Button asChild size="lg" className="mt-10">
        <Link to="/">
          <ArrowLeft /> Voltar ao início
        </Link>
      </Button>
    </section>
  );
}
