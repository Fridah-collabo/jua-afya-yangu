import { GoogleMap, InfoWindowF, MarkerF, useJsApiLoader } from "@react-google-maps/api";
import { useEffect, useMemo, useState } from "react";
import { GOOGLE_MAPS_KEY } from "../../lib/constants";
import { directionsUrl } from "../../lib/swahili";
import type { Coords, Hospital, HospitalDetails } from "../../lib/types";
import { Spinner } from "../ui/Spinner";

export type DetailsEntry =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ok"; data: HospitalDetails };

interface HospitalMapProps {
  center: Coords;
  hospitals: Hospital[];
  selectedId: string | null;
  details: DetailsEntry | undefined;
  onSelect: (placeId: string) => void;
  onCloseInfo: () => void;
}

const MAP_STYLE = { width: "100%", height: "100%" } as const;

function pinIcon(color: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="42" viewBox="0 0 34 42"><path d="M17 1C8.7 1 2 7.6 2 15.8 2 26.6 17 41 17 41s15-14.4 15-25.2C32 7.6 25.3 1 17 1z" fill="${color}" stroke="#ffffff" stroke-width="2"/><path d="M17 9v14M10 16h14" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function HospitalMap({ center, hospitals, selectedId, details, onSelect, onCloseInfo }: HospitalMapProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "jua-afya-google-maps",
    googleMapsApiKey: GOOGLE_MAPS_KEY,
    language: "sw",
    region: "KE",
  });
  const [map, setMap] = useState<google.maps.Map | null>(null);

  // Fit the view to the user and all results whenever the result set changes.
  useEffect(() => {
    if (!map) return;
    if (hospitals.length === 0) {
      map.setCenter(center);
      map.setZoom(14);
      return;
    }
    const bounds = new google.maps.LatLngBounds();
    bounds.extend(center);
    hospitals.forEach((h) => bounds.extend({ lat: h.lat, lng: h.lng }));
    map.fitBounds(bounds, 48);
  }, [map, hospitals, center]);

  const selected = useMemo(() => hospitals.find((h) => h.placeId === selectedId) ?? null, [hospitals, selectedId]);

  useEffect(() => {
    if (map && selected) map.panTo({ lat: selected.lat, lng: selected.lng });
  }, [map, selected]);

  if (!GOOGLE_MAPS_KEY) {
    return (
      <div className="flex h-full min-h-[320px] items-center justify-center rounded-2xl bg-sand-deep p-6 text-center">
        <p className="max-w-sm text-base text-ink">
          Ramani haipatikani kwa sasa. Bado unaweza kutumia orodha ya hospitali na kupata njia kupitia kitufe cha “Njia”.
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div role="alert" className="flex h-full min-h-[320px] items-center justify-center rounded-2xl bg-alert-tint p-6 text-center">
        <p className="max-w-sm text-base text-ink">
          Ramani haikuweza kupakia. Tumia orodha ya hospitali upande mwingine.
        </p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex h-full min-h-[320px] items-center justify-center rounded-2xl bg-sand-deep">
        <Spinner label="Ramani inapakia…" />
      </div>
    );
  }

  const phone = details?.status === "ok" ? details.data.phone : null;

  return (
    <div
      role="region"
      aria-label="Ramani ya hospitali zilizo karibu. Orodha kamili ipo upande mwingine."
      className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-[rgba(15,92,63,0.08)]"
    >
      <GoogleMap
        mapContainerStyle={MAP_STYLE}
        center={center}
        zoom={14}
        onLoad={setMap}
        onUnmount={() => setMap(null)}
        onClick={onCloseInfo}
        options={{
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: false,
          gestureHandling: "cooperative",
          clickableIcons: false,
        }}
      >
        <MarkerF
          position={center}
          title="Ulipo"
          zIndex={2}
          icon={{
            path: google.maps.SymbolPath.CIRCLE,
            scale: 9,
            fillColor: "#E9A23B",
            fillOpacity: 1,
            strokeColor: "#1A1A1A",
            strokeWeight: 2,
          }}
        />

        {hospitals.map((h) => (
          <MarkerF
            key={h.placeId}
            position={{ lat: h.lat, lng: h.lng }}
            title={h.name}
            onClick={() => onSelect(h.placeId)}
            icon={{
              url: pinIcon(h.placeId === selectedId ? "#1A1A1A" : "#0F5C3F"),
              scaledSize: new google.maps.Size(34, 42),
            }}
          />
        ))}

        {selected ? (
          <InfoWindowF
            position={{ lat: selected.lat, lng: selected.lng }}
            onCloseClick={onCloseInfo}
            options={{ pixelOffset: new google.maps.Size(0, -42) }}
          >
            <div className="max-w-[240px] space-y-2 font-sans text-[15px] leading-snug text-ink">
              <p className="font-bold">{selected.name}</p>
              {selected.address ? <p>{selected.address}</p> : null}
              {details?.status === "loading" ? <p>Simu inapakia…</p> : null}
              {phone ? (
                <p>
                  Simu:{" "}
                  <a href={`tel:${phone.replace(/\s+/g, "")}`} className="font-semibold text-primary underline">
                    {phone}
                  </a>
                </p>
              ) : null}
              {details?.status === "ok" && !phone ? <p>Namba ya simu haijapatikana.</p> : null}
              <a
                href={directionsUrl(selected.lat, selected.lng)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-semibold text-primary underline"
              >
                Njia (Directions)
              </a>
            </div>
          </InfoWindowF>
        ) : null}
      </GoogleMap>
    </div>
  );
}
