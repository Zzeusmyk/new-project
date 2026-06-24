import { useCallback, useEffect, useState } from "react";

/**
 * useFetch — minimal data-fetching hook with loading/error/refetch.
 * Handles abort on unmount and exposes a manual refetch().
 *
 *   const { data, loading, error, refetch } = useFetch(url, { auto: true });
 */
export function useFetch(url, { auto = true, transform } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(auto);
  const [error, setError] = useState(null);

  const run = useCallback(
    async (signal) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url, { signal });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const json = await res.json();
        setData(transform ? transform(json) : json);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || "Something went wrong");
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [url, transform]
  );

  useEffect(() => {
    if (!auto) return;
    const ctrl = new AbortController();
    run(ctrl.signal);
    return () => ctrl.abort();
  }, [auto, run]);

  const refetch = useCallback(() => run(), [run]);

  return { data, loading, error, refetch };
}
