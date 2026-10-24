import { useEffect, useRef } from "react";

/**
 * Anima a entrada do elemento ao rolar. É um aprimoramento progressivo: o que já está
 * na tela ao montar aparece no próximo frame, sem depender do IntersectionObserver.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add("is-visible");

    if (typeof IntersectionObserver === "undefined") {
      show();
      return;
    }

    // rede de segurança: conteúdo nunca fica invisível se o observer não disparar
    const fallback = window.setTimeout(show, 1500);

    const frame = requestAnimationFrame(() => {
      const { top, bottom } = el.getBoundingClientRect();
      if (top < window.innerHeight && bottom > 0) show();
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);
  return ref;
}
