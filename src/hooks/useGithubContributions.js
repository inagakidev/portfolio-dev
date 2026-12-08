import { useEffect, useState } from 'react';
import { GITHUB_API, normalize } from '../utils/contributions';

const CACHE_MS = 60 * 60 * 1000;

function readCache(key) {
  try {
    const cached = JSON.parse(sessionStorage.getItem(key));
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.data;
  } catch {
    // sessionStorage indisponível ou cache corrompido: busca de novo.
  }
  return null;
}

function writeCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch {
    // Sem espaço ou modo privado: segue sem cache.
  }
}

// Contribuições do último ano. Só busca quando o elemento de `ref` chega
// perto da tela, e guarda por uma hora na sessão.
export function useGithubContributions(user, ref) {
  const key = `gh-contrib:${user}`;
  const [state, setState] = useState(() => {
    const data = readCache(key);
    return data ? { status: 'ready', ...data } : { status: 'idle', days: [], total: 0 };
  });

  // Lido só na montagem: com cache pronto não há o que buscar.
  const [cached] = useState(state.status === 'ready');

  useEffect(() => {
    if (cached) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    const controller = new AbortController();
    const load = () => {
      setState((s) => ({ ...s, status: 'loading' }));
      fetch(`${GITHUB_API}/${encodeURIComponent(user)}?y=last`, { signal: controller.signal })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((payload) => {
          const data = normalize(payload);
          if (!data.days.length) throw new Error('empty');
          writeCache(key, data);
          setState({ status: 'ready', ...data });
        })
        .catch((error) => {
          if (error.name !== 'AbortError') setState((s) => ({ ...s, status: 'error' }));
        });
    };

    if (typeof IntersectionObserver === 'undefined') {
      load();
      return () => controller.abort();
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      },
      { rootMargin: '400px 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, [cached, key, ref, user]);

  return state;
}
