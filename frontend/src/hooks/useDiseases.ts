import { useCallback, useEffect, useState } from "react";
import { errorMessage, getDiseaseFilters, getDiseases, isAbortError } from "../lib/api";
import type { DiseaseFilterOptions, DiseaseQuery, DiseaseSummary, PageMeta } from "../lib/types";

interface DiseasesState {
  data: DiseaseSummary[];
  meta: PageMeta | null;
  loading: boolean;
  error: string | null;
}

export function useDiseases(query: DiseaseQuery) {
  const [state, setState] = useState<DiseasesState>({ data: [], meta: null, loading: true, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  const { category, ageGroup, gender, search, page, pageSize } = query;

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    getDiseases({ category, ageGroup, gender, search, page, pageSize }, controller.signal)
      .then((res) => setState({ data: res.data, meta: res.meta, loading: false, error: null }))
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        setState((s) => ({ ...s, loading: false, error: errorMessage(err) }));
      });

    return () => controller.abort();
  }, [category, ageGroup, gender, search, page, pageSize, reloadKey]);

  const retry = useCallback(() => setReloadKey((k) => k + 1), []);
  return { ...state, retry };
}

export function useDiseaseFilters(): DiseaseFilterOptions | null {
  const [filters, setFilters] = useState<DiseaseFilterOptions | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    getDiseaseFilters(controller.signal)
      .then(setFilters)
      .catch(() => {
        // Non-critical: the filter bar falls back to built-in Swahili labels.
      });
    return () => controller.abort();
  }, []);

  return filters;
}
