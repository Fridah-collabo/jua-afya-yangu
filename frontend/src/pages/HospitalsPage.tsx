import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { HospitalList } from "../components/hospital/HospitalList";
import { HospitalDisclaimer } from "../components/hospital/HospitalDisclaimer";
import { HospitalMap, type DetailsEntry } from "../components/hospital/HospitalMap";
import { LocationPrompt } from "../components/hospital/LocationPrompt";
import { Container } from "../components/layout/Container";
import { buttonClasses } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { Select } from "../components/ui/Select";
import { Spinner } from "../components/ui/Spinner";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useGeolocation } from "../hooks/useGeolocation";
import { errorMessage, getHospitalDetails, getNearbyHospitals, isAbortError } from "../lib/api";
import { DEFAULT_RADIUS_METERS, HOSPITAL_TABS, RADIUS_OPTIONS } from "../lib/constants";
import { directionsUrl } from "../lib/swahili";
import type { Hospital, HospitalTab } from "../lib/types";

interface ListState {
  hospitals: Hospital[];
  loading: boolean;
  error: string | null;
}

export default function HospitalsPage() {
  useDocumentTitle("Hospitali zilizo karibu");
  const geo = useGeolocation();
  const [params] = useSearchParams();
  const { request: requestLocation } = geo;

  const [tab, setTab] = useState<HospitalTab>("all");
  const [radius, setRadius] = useState(DEFAULT_RADIUS_METERS);
  const [list, setList] = useState<ListState>({ hospitals: [], loading: false, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detailsById, setDetailsById] = useState<Record<string, DetailsEntry>>({});
  const requestedDetails = useRef(new Set<string>());
  const [modalId, setModalId] = useState<string | null>(null);

  // "Pata msaada" links arrive with ?locate=1 and should ask for the location immediately.
  const autoLocated = useRef(false);
  useEffect(() => {
    if (params.get("locate") === "1" && !autoLocated.current) {
      autoLocated.current = true;
      requestLocation();
    }
  }, [params, requestLocation]);

  const lat = geo.coords?.lat;
  const lng = geo.coords?.lng;

  useEffect(() => {
    if (lat === undefined || lng === undefined) return;
    const controller = new AbortController();
    setList((l) => ({ ...l, loading: true, error: null }));
    setSelectedId(null);

    getNearbyHospitals({ lat, lng, radius, type: tab }, controller.signal)
      .then((res) => setList({ hospitals: res.data, loading: false, error: null }))
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
        setList({ hospitals: [], loading: false, error: errorMessage(err) });
      });

    return () => controller.abort();
  }, [lat, lng, radius, tab, reloadKey]);

  const loadDetails = useCallback((placeId: string): void => {
    if (requestedDetails.current.has(placeId)) return;
    requestedDetails.current.add(placeId);
    setDetailsById((d) => ({ ...d, [placeId]: { status: "loading" } }));
    getHospitalDetails(placeId)
      .then((data) => setDetailsById((d) => ({ ...d, [placeId]: { status: "ok", data } })))
      .catch(() => {
        requestedDetails.current.delete(placeId); // allow a retry on the next click
        setDetailsById((d) => ({ ...d, [placeId]: { status: "error" } }));
      });
  }, []);

  const select = useCallback(
    (placeId: string): void => {
      setSelectedId(placeId);
      loadDetails(placeId);
    },
    [loadDetails],
  );

  const openDetails = useCallback(
    (placeId: string): void => {
      setSelectedId(placeId);
      loadDetails(placeId);
      setModalId(placeId);
    },
    [loadDetails],
  );

  function onTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number): void {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % HOSPITAL_TABS.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + HOSPITAL_TABS.length) % HOSPITAL_TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = HOSPITAL_TABS.length - 1;
    else return;
    e.preventDefault();
    const target = HOSPITAL_TABS[next];
    if (!target) return;
    setTab(target.value);
    document.getElementById(`tab-${target.value}`)?.focus();
  }

  const modalHospital = list.hospitals.find((h) => h.placeId === modalId) ?? null;
  const modalDetails = modalId ? detailsById[modalId] : undefined;

  return (
    <div className="py-16">
      <Container className="space-y-8">
        <header className="space-y-3">
          <h1 className="text-4xl">Hospitali zilizo karibu nawe</h1>
          <p className="max-w-2xl text-muted">
            Tazama hospitali kwenye ramani, jua umbali, na upate njia ya kufika.
          </p>
        </header>

        <LocationPrompt
          status={geo.status}
          hasLocation={geo.coords !== null}
          countyName={geo.countyName}
          onUseLocation={geo.request}
          onSelectCounty={geo.selectCounty}
        />

        <HospitalDisclaimer />

        {geo.coords ? (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div role="tablist" aria-label="Aina ya hospitali" className="inline-flex rounded-xl bg-sand-deep p-1">
                {HOSPITAL_TABS.map((t, i) => (
                  <button
                    key={t.value}
                    id={`tab-${t.value}`}
                    role="tab"
                    type="button"
                    aria-selected={tab === t.value}
                    aria-controls="hospital-panel"
                    tabIndex={tab === t.value ? 0 : -1}
                    onClick={() => setTab(t.value)}
                    onKeyDown={(e) => onTabKeyDown(e, i)}
                    className={`min-h-[44px] rounded-lg px-4 py-2 text-base font-semibold transition-colors ${
                      tab === t.value ? "bg-white text-primary shadow-[0_1px_3px_rgba(0,0,0,0.06)]" : "text-ink hover:bg-white/60"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <Select
                label="Umbali wa utafutaji"
                value={String(radius)}
                onChange={(e) => setRadius(Number(e.target.value))}
                options={RADIUS_OPTIONS}
                wrapperClassName="w-full sm:w-56"
              />
            </div>

            <div
              id="hospital-panel"
              role="tabpanel"
              aria-labelledby={`tab-${tab}`}
              className="grid gap-6 lg:h-[680px] lg:grid-cols-5"
            >
              <div className="h-[380px] lg:col-span-3 lg:h-full">
                <HospitalMap
                  center={geo.coords}
                  hospitals={list.hospitals}
                  selectedId={selectedId}
                  details={selectedId ? detailsById[selectedId] : undefined}
                  onSelect={select}
                  onCloseInfo={() => setSelectedId(null)}
                />
              </div>
              <div className="lg:col-span-2 lg:h-full lg:overflow-y-auto lg:pr-2">
                <HospitalList
                  hospitals={list.hospitals}
                  loading={list.loading}
                  error={list.error}
                  selectedId={selectedId}
                  onSelect={select}
                  onOpenDetails={openDetails}
                  onRetry={() => setReloadKey((k) => k + 1)}
                  radiusKm={radius / 1000}
                />
              </div>
            </div>
          </div>
        ) : null}
      </Container>

      <Modal open={modalId !== null} onClose={() => setModalId(null)} title={modalHospital?.name ?? "Maelezo ya hospitali"}>
        {modalDetails?.status === "loading" || modalDetails === undefined ? (
          <Spinner label="Inapakia maelezo…" />
        ) : null}
        {modalDetails?.status === "error" ? (
          <p role="alert" className="text-alert">
            Hatukuweza kupata maelezo ya hospitali hii. Funga dirisha hili kisha ujaribu tena.
          </p>
        ) : null}
        {modalDetails?.status === "ok" ? (
          <div className="space-y-4">
            <p>{modalDetails.data.address}</p>
            <dl className="space-y-3 text-base">
              <div>
                <dt className="font-semibold">Simu</dt>
                <dd>
                  {modalDetails.data.phone ? (
                    <a href={`tel:${modalDetails.data.phone.replace(/\s+/g, "")}`} className="rounded text-primary underline">
                      {modalDetails.data.phone}
                    </a>
                  ) : (
                    "Haijapatikana"
                  )}
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Tovuti</dt>
                <dd>
                  {modalDetails.data.website ? (
                    <a
                      href={modalDetails.data.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all rounded text-primary underline"
                    >
                      {modalDetails.data.website}
                    </a>
                  ) : (
                    "Haijapatikana"
                  )}
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Saa za kazi</dt>
                <dd>
                  {modalDetails.data.hours ? (
                    <ul className="space-y-1">
                      {modalDetails.data.hours.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  ) : (
                    "Hazijapatikana. Piga simu kuthibitisha."
                  )}
                </dd>
              </div>
            </dl>
            <a
              href={directionsUrl(modalDetails.data.lat, modalDetails.data.lng)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("primary", "md", "w-full")}
            >
              Pata njia ya kufika
              <span className="sr-only"> (inafunguka kwenye dirisha jipya)</span>
            </a>
          </div>
        ) : null}
        <HospitalDisclaimer />
      </Modal>
    </div>
  );
}
