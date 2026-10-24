import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { mockFor } from "@/lib/mock";

const cache = new Map<string, unknown>();

/** Descarta o cache das rotas que começam com `prefix`, para que a próxima leitura busque dados novos. */
export function invalidateApi(prefix: string) {
  for (const key of cache.keys()) if (key.startsWith(prefix)) cache.delete(key);
}

/** Busca simples com cache em memória para que a navegação entre páginas não pisque. */
export function useApi<T>(path: string | null, { auth = false }: { auth?: boolean } = {}) {
  const [state, setState] = useState<{ data: T | undefined; error: ApiError | null; loading: boolean }>(() => ({
    data: path ? (cache.get(path) as T | undefined) : undefined,
    error: null,
    loading: path ? !cache.has(path) : false,
  }));

  useEffect(() => {
    if (!path) return;
    let active = true;
    setState({ data: cache.get(path) as T | undefined, error: null, loading: !cache.has(path) });
    api<T>(path, { auth })
      .then((data) => {
        cache.set(path, data);
        if (active) setState({ data, error: null, loading: false });
      })
      .catch((error: ApiError) => {
        // Só quando a API está fora do ar (sem resposta ou erro do proxy) cai para os dados de demonstração.
        const offline = error.status === 0 || error.status >= 500;
        const mock = offline ? (mockFor(path) as T | undefined) : undefined;
        if (mock !== undefined) {
          if (active) setState({ data: mock, error: null, loading: false });
          return;
        }
        if (active) setState((s) => ({ ...s, error, loading: false }));
      });
    return () => {
      active = false;
    };
  }, [path, auth]);

  return state;
}
