import { Clock, Info, MapPin, Navigation, Star } from "lucide-react";
import { directionsUrl, formatDistance, HOSPITAL_TYPE_LABEL } from "../../lib/swahili";
import type { Hospital, HospitalType } from "../../lib/types";
import { Badge, type BadgeTone } from "../ui/Badge";
import { Button, buttonClasses } from "../ui/Button";
import { CARD_CLASSES } from "../ui/Card";

const TYPE_TONE: Record<HospitalType, BadgeTone> = {
  public: "green",
  fbo: "green",
  private: "amber",
  ngo: "neutral",
  uncertain: "neutral",
};

interface HospitalCardProps {
  hospital: Hospital;
  selected: boolean;
  onSelect: (placeId: string) => void;
  onOpenDetails: (placeId: string) => void;
}

export function HospitalCard({ hospital, selected, onSelect, onOpenDetails }: HospitalCardProps) {
  return (
    <li
      className={`${CARD_CLASSES} space-y-4 p-5 ${selected ? "border-primary ring-1 ring-primary" : ""}`}
      aria-current={selected || undefined}
    >
      <div className="space-y-1">
        <h3 className="text-lg">{hospital.name}</h3>
        {hospital.address ? (
          <p className="flex items-start gap-2 text-base text-muted">
            <MapPin aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
            <span>{hospital.address}</span>
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={TYPE_TONE[hospital.type]}>{HOSPITAL_TYPE_LABEL[hospital.type]}</Badge>
        <Badge>{formatDistance(hospital.distanceMeters)}</Badge>
        {hospital.openNow !== null ? (
          <Badge tone={hospital.openNow ? "green" : "red"}>
            <Clock aria-hidden="true" className="mr-1 h-4 w-4" />
            {hospital.openNow ? "Iko wazi sasa" : "Imefungwa sasa"}
          </Badge>
        ) : null}
        {hospital.rating !== null ? (
          <Badge>
            <Star aria-hidden="true" className="mr-1 h-4 w-4" />
            <span className="sr-only">Alama </span>
            {hospital.rating.toFixed(1)}
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => onSelect(hospital.placeId)} aria-pressed={selected}>
          Onyesha kwenye ramani
        </Button>
        <Button variant="ghost" onClick={() => onOpenDetails(hospital.placeId)}>
          <Info aria-hidden="true" className="h-5 w-5" />
          Maelezo
        </Button>
        <a
          href={directionsUrl(hospital.lat, hospital.lng)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("ghost")}
        >
          <Navigation aria-hidden="true" className="h-5 w-5" />
          Njia
          <span className="sr-only"> (inafunguka kwenye dirisha jipya)</span>
        </a>
      </div>
    </li>
  );
}
