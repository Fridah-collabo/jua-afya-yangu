import { SearchX } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { DiseaseCard } from "../components/disease/DiseaseCard";
import { DiseaseFilterBar, type DiseaseFilterValues } from "../components/disease/DiseaseFilterBar";
import { Container } from "../components/layout/Container";
import { Button } from "../components/ui/Button";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorState } from "../components/ui/ErrorState";
import { Spinner } from "../components/ui/Spinner";
import { useDebounce } from "../hooks/useDebounce";
import { useDiseaseFilters, useDiseases } from "../hooks/useDiseases";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import type { AgeGroup, DiseaseCategory, Gender } from "../lib/types";

const CATEGORIES: DiseaseCategory[] = ["COMMUNICABLE", "NCD", "CHILD_UNDER5", "OTHER"];
const AGES: AgeGroup[] = ["INFANT", "CHILD", "TEEN", "ADULT", "ELDERLY"];
const GENDERS: Gender[] = ["ALL", "MALE", "FEMALE"];
const PAGE_SIZE = 12;

function pick<T extends string>(value: string | null, allowed: readonly T[]): T | "" {
  return allowed.find((a) => a === value) ?? "";
}

export default function DiseasesPage() {
  useDocumentTitle("Magonjwa");
  const [params, setParams] = useSearchParams();
  const filters = useDiseaseFilters();

  const category = pick(params.get("category"), CATEGORIES);
  const ageGroup = pick(params.get("ageGroup"), AGES);
  const gender = pick(params.get("gender"), GENDERS);
  const urlSearch = params.get("search") ?? "";
  const page = Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1);

  // The text box updates instantly; the URL (and the request) follow after a pause.
  const [searchInput, setSearchInput] = useState(urlSearch);
  const debouncedSearch = useDebounce(searchInput.trim(), 350);

  useEffect(() => {
    if (debouncedSearch === urlSearch) return;
    if (debouncedSearch.length === 1) return; // API requires at least 2 characters
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (debouncedSearch) next.set("search", debouncedSearch);
        else next.delete("search");
        next.delete("page");
        return next;
      },
      { replace: true },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch]);

  function patchParams(patch: Record<string, string | null>): void {
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [k, v] of Object.entries(patch)) {
        if (v) next.set(k, v);
        else next.delete(k);
      }
      if (!("page" in patch)) next.delete("page");
      return next;
    });
  }

  function onFilterChange(patch: Partial<DiseaseFilterValues>): void {
    if (patch.search !== undefined) setSearchInput(patch.search);
    const rest: Record<string, string | null> = {};
    if (patch.category !== undefined) rest["category"] = patch.category || null;
    if (patch.ageGroup !== undefined) rest["ageGroup"] = patch.ageGroup || null;
    if (patch.gender !== undefined) rest["gender"] = patch.gender || null;
    if (Object.keys(rest).length) patchParams(rest);
  }

  function reset(): void {
    setSearchInput("");
    setParams({}, { replace: true });
  }

  const { data, meta, loading, error, retry } = useDiseases({
    category: category || undefined,
    ageGroup: ageGroup || undefined,
    gender: gender || undefined,
    search: urlSearch.length >= 2 ? urlSearch : undefined,
    page,
    pageSize: PAGE_SIZE,
  });

  return (
    <div className="py-16">
      <Container className="space-y-8">
        <header className="space-y-3">
          <h1 className="text-4xl">Magonjwa</h1>
          <p className="max-w-2xl text-muted">
            Chagua kundi, umri au jinsia ili kupata ugonjwa unaotafuta, au andika jina lake.
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
          <aside aria-label="Vichujio" className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-[rgba(15,92,63,0.08)] bg-white p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
              <DiseaseFilterBar
                filters={filters}
                values={{ search: searchInput, category, ageGroup, gender }}
                onChange={onFilterChange}
                onReset={reset}
              />
            </div>
          </aside>

          <section aria-live="polite" aria-busy={loading} className="space-y-6">
            {meta && !loading && !error ? (
              <p className="text-base text-muted">
                {meta.total === 0 ? "Hakuna magonjwa" : `Magonjwa ${meta.total} yamepatikana`}
              </p>
            ) : null}

            {loading ? (
              <div className="flex justify-center py-16">
                <Spinner label="Tunatafuta magonjwa…" />
              </div>
            ) : error ? (
              <ErrorState message={error} onRetry={retry} />
            ) : data.length === 0 ? (
              <EmptyState
                icon={SearchX}
                title="Hatukupata ugonjwa huo"
                description="Jaribu kuandika jina kwa njia nyingine, au ondoa baadhi ya vichujio ili kuona matokeo zaidi."
                action={
                  <Button variant="secondary" onClick={reset}>
                    Futa vichujio vyote
                  </Button>
                }
              />
            ) : (
              <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {data.map((d) => (
                  <DiseaseCard key={d.id} disease={d} />
                ))}
              </ul>
            )}

            {meta && meta.totalPages > 1 && !error ? (
              <nav aria-label="Kurasa" className="flex items-center justify-between gap-4 pt-4">
                <Button
                  variant="secondary"
                  disabled={meta.page <= 1}
                  onClick={() => patchParams({ page: meta.page > 2 ? String(meta.page - 1) : null })}
                >
                  Iliyotangulia
                </Button>
                <span className="text-base text-muted">
                  Ukurasa {meta.page} kati ya {meta.totalPages}
                </span>
                <Button
                  variant="secondary"
                  disabled={meta.page >= meta.totalPages}
                  onClick={() => patchParams({ page: String(meta.page + 1) })}
                >
                  Inayofuata
                </Button>
              </nav>
            ) : null}
          </section>
        </div>
      </Container>
    </div>
  );
}
