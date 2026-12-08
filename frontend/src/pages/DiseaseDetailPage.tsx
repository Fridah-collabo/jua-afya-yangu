import { ArrowLeft, MapPin } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { DiseaseDetail } from "../components/disease/DiseaseDetail";
import { Container } from "../components/layout/Container";
import { buttonClasses } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { EmptyState } from "../components/ui/EmptyState";
import { ErrorState } from "../components/ui/ErrorState";
import { Spinner } from "../components/ui/Spinner";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { ApiError, errorMessage, getDisease, isAbortError } from "../lib/api";
import { DISCLAIMER } from "../lib/constants";
import type { Disease } from "../lib/types";

type State =
  | { status: "loading" }
  | { status: "notFound" }
  | { status: "error"; message: string }
  | { status: "ok"; disease: Disease };

export default function DiseaseDetailPage() {
  const { slug = "" } = useParams();
  const [state, setState] = useState<State>({ status: "loading" });
  const [reloadKey, setReloadKey] = useState(0);

  useDocumentTitle(state.status === "ok" ? state.disease.nameSw : "Ugonjwa");

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: "loading" });
    getDisease(slug, controller.signal)
      .then((disease) => setState({ status: "ok", disease }))
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        if (err instanceof ApiError && err.code === "DISEASE_NOT_FOUND") setState({ status: "notFound" });
        else setState({ status: "error", message: errorMessage(err) });
      });
    return () => controller.abort();
  }, [slug, reloadKey]);

  const retry = useCallback(() => setReloadKey((k) => k + 1), []);

  return (
    <div className="py-16 pb-28 lg:pb-16">
      <Container className="space-y-8">
        <Link to="/magonjwa" className="inline-flex items-center gap-2 rounded font-semibold text-primary">
          <ArrowLeft aria-hidden="true" className="h-5 w-5" />
          Magonjwa yote
        </Link>

        {state.status === "loading" ? (
          <div className="flex justify-center py-16">
            <Spinner label="Inapakia taarifa za ugonjwa…" />
          </div>
        ) : null}

        {state.status === "notFound" ? (
          <EmptyState
            icon={MapPin}
            title="Ugonjwa huu haujapatikana"
            description="Huenda kiungo kimebadilika. Rudi kwenye orodha ya magonjwa ili uutafute."
            action={
              <Link to="/magonjwa" className={buttonClasses("primary")}>
                Rudi kwenye magonjwa
              </Link>
            }
          />
        ) : null}

        {state.status === "error" ? <ErrorState message={state.message} onRetry={retry} /> : null}

        {state.status === "ok" ? (
          <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
            <div className="space-y-8">
              <DiseaseDetail disease={state.disease} />
              <p className="text-base text-muted">{DISCLAIMER}</p>
            </div>

            {/* Desktop: sticky side card. */}
            <aside aria-label="Pata msaada" className="hidden lg:block">
              <Card className="sticky top-24 space-y-4 p-6">
                <h2 className="text-xl">Unahitaji msaada?</h2>
                <p className="text-base text-muted">Tafuta hospitali iliyo karibu nawe sasa hivi.</p>
                <Link to="/hospitali?locate=1" className={buttonClasses("primary", "lg", "w-full")}>
                  <MapPin aria-hidden="true" className="h-5 w-5" />
                  Pata msaada
                </Link>
              </Card>
            </aside>
          </div>
        ) : null}
      </Container>

      {/* Mobile: sticky bottom bar. */}
      {state.status === "ok" ? (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-primary/10 bg-sand p-4 lg:hidden">
          <Link to="/hospitali?locate=1" className={buttonClasses("primary", "lg", "w-full")}>
            <MapPin aria-hidden="true" className="h-5 w-5" />
            Pata msaada
          </Link>
        </div>
      ) : null}
    </div>
  );
}
