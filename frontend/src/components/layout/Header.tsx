import { useEffect, useState } from "react";
import { HeartPulse, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { APP_NAME } from "../../lib/constants";
import { Container } from "./Container";

const NAV_ITEMS = [
  { to: "/", label: "Nyumbani", end: true },
  { to: "/magonjwa", label: "Magonjwa", end: false },
  { to: "/hospitali", label: "Hospitali", end: false },
  { to: "/kuhusu", label: "Kuhusu", end: false },
] as const;

function navClass({ isActive }: { isActive: boolean }): string {
  return `block rounded-lg px-3 py-2 text-base font-medium transition-colors ${
    isActive ? "bg-primary-tint text-primary" : "text-ink hover:bg-primary/5"
  }`;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu after navigating.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-30 border-b border-primary/10 bg-sand">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 rounded-lg" aria-label={`${APP_NAME} — ukurasa wa nyumbani`}>
          <HeartPulse aria-hidden="true" className="h-6 w-6 text-primary" />
          <span className="font-heading text-lg font-bold tracking-[-0.02em] text-primary">{APP_NAME}</span>
        </Link>

        <nav aria-label="Menyu kuu" className="hidden md:block">
          <ul className="flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end} className={navClass}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="rounded-lg p-2 text-primary hover:bg-primary/5 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Funga menyu" : "Fungua menyu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
        </button>
      </Container>

      {open ? (
        <nav id="mobile-menu" aria-label="Menyu ya simu" className="border-t border-primary/10 bg-sand md:hidden">
          <Container className="py-4">
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className={navClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
