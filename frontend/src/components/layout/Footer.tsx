import { Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { APP_NAME, DISCLAIMER, EMERGENCY } from "../../lib/constants";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-sand-deep">
      <Container className="space-y-8 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <p className="font-heading text-lg font-bold tracking-[-0.02em] text-primary">{APP_NAME}</p>
            <p className="max-w-md text-base text-ink">{DISCLAIMER}</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg">Unahitaji msaada haraka?</h2>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-ink">
              <Phone aria-hidden="true" className="h-5 w-5 text-primary" />
              <span>Msaada wa dharura:</span>
              {EMERGENCY.general.map((n, i) => (
                <span key={n.label}>
                  <a href={n.href} className="rounded font-semibold text-primary underline underline-offset-2">
                    {n.label}
                  </a>
                  {i < EMERGENCY.general.length - 1 ? <span> au </span> : null}
                </span>
              ))}
            </p>
            <p className="text-base text-ink">
              Unyanyasaji wa kijinsia (GBV), bila malipo, saa 24:{" "}
              <a href={EMERGENCY.gbv.href} className="rounded font-semibold text-primary underline underline-offset-2">
                {EMERGENCY.gbv.label}
              </a>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-primary/10 pt-6 text-base text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {APP_NAME}. Haki zote zimehifadhiwa.</p>
          <nav aria-label="Viungo vya chini">
            <ul className="flex gap-6">
              <li>
                <Link to="/magonjwa" className="rounded underline underline-offset-2">
                  Magonjwa
                </Link>
              </li>
              <li>
                <Link to="/hospitali" className="rounded underline underline-offset-2">
                  Hospitali
                </Link>
              </li>
              <li>
                <Link to="/kuhusu" className="rounded underline underline-offset-2">
                  Kuhusu
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
