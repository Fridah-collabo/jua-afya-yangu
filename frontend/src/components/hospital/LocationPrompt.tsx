import { LocateFixed } from "lucide-react";
import type { GeoStatus } from "../../hooks/useGeolocation";
import { COUNTIES } from "../../lib/constants";
import { Button } from "../ui/Button";
import { Select } from "../ui/Select";

interface LocationPromptProps {
  status: GeoStatus;
  hasLocation: boolean;
  countyName: string | null;
  onUseLocation: () => void;
  onSelectCounty: (name: string) => void;
}

const STATUS_MESSAGE: Partial<Record<GeoStatus, string>> = {
  denied:
    "Hujaruhusu tuone eneo lako, na hilo ni sawa. Chagua mji wako kwenye orodha hapa chini ili tukuonyeshe hospitali zilizo karibu.",
  unavailable: "Kifaa chako hakiwezi kutoa eneo. Chagua mji wako kwenye orodha hapa chini.",
  error: "Hatukuweza kupata eneo lako sasa hivi. Jaribu tena, au chagua mji wako kwenye orodha.",
};

export function LocationPrompt({ status, hasLocation, countyName, onUseLocation, onSelectCounty }: LocationPromptProps) {
  const message = STATUS_MESSAGE[status];

  return (
    <div className="space-y-4">
      {!hasLocation ? (
        <p className="max-w-2xl text-lg">
          Ili tukuonyeshe hospitali zilizo karibu nawe, tunahitaji kujua ulipo. Eneo lako halihifadhiwi.
        </p>
      ) : null}

      {message ? (
        <p role="status" className="max-w-2xl rounded-xl bg-[#FBEBCF] p-4 text-base text-ink">
          {message}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <Button onClick={onUseLocation} loading={status === "loading"} size="lg" className="sm:shrink-0">
          <LocateFixed aria-hidden="true" className="h-5 w-5" />
          Tumia eneo langu
        </Button>
        <Select
          label="Au chagua mji wako"
          value={countyName ?? ""}
          onChange={(e) => {
            if (e.target.value) onSelectCounty(e.target.value);
          }}
          options={COUNTIES.map((c) => ({ value: c.name, label: c.name }))}
          placeholder="Chagua mji…"
          wrapperClassName="w-full sm:max-w-xs"
        />
      </div>
    </div>
  );
}
