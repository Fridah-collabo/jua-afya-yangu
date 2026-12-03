import { Activity, ArrowRight, Baby, Bug, MapPin, Search } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Container } from "../components/layout/Container";
import { Button, buttonClasses } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { SLOGAN } from "../lib/constants";

const CATEGORIES = [
  {
    key: "COMMUNICABLE",
    title: "Magonjwa ya Kuambukiza",
    text: "Malaria, homa ya matumbo, kifua kikuu, kipindupindu, VVU na mengine yanayosambaa kati ya watu.",
    icon: Bug,
  },
  {
    key: "NCD",
    title: "Magonjwa Yasiyoambukiza",
    text: "Kisukari, shinikizo la damu, pumu, saratani na selimundu — magonjwa ya muda mrefu yanayodhibitiwa.",
    icon: Activity,
  },
  {
    key: "CHILD_UNDER5",
    title: "Watoto Chini ya Miaka 5",
    text: "Surua, kuhara, nimonia, utapiamlo na kifaduro: jinsi ya kumlinda mtoto wako mapema.",
    icon: Baby,
  },
] as const;

export default function HomePage() {
  useDocumentTitle();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    const q = query.trim();
    navigate(q.length >= 2 ? `/magonjwa?search=${encodeURIComponent(q)}` : "/magonjwa");
  }

  return (
    <>
      <section className="relative min-h-[420px] overflow-hidden bg-primary-dark text-white sm:min-h-[460px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-3"
        >
          <div className="relative h-full w-full overflow-hidden">
            <img
              src="/media/pic1.jpg"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="relative h-full w-full overflow-hidden">
            <video
              src="/media/clip1.mp4"
              poster="/media/pic1.jpg"
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="relative h-full w-full overflow-hidden">
            <img
              src="/media/pic2.jpg"
              alt=""
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary-dark/90 via-primary-dark/80 to-primary-dark/70"
        />

        <Container className="relative z-10 flex min-h-[420px] flex-col justify-center space-y-8 py-16 sm:min-h-[460px]">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl text-white drop-shadow-sm sm:text-5xl lg:text-6xl">{SLOGAN}</h1>
            <p className="max-w-2xl text-lg text-white/95 drop-shadow-sm">
              Elewa magonjwa ya kawaida kwa Kiswahili rahisi, jua dalili za hatari, na upate hospitali iliyo karibu nawe.
            </p>
          </div>
          <form role="search" onSubmit={onSubmit} className="flex max-w-2xl flex-col gap-4 sm:flex-row">
            <Input
              label="Tafuta ugonjwa"
              hideLabel
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tafuta ugonjwa…"
              leading={<Search aria-hidden="true" className="h-5 w-5" />}
              wrapperClassName="flex-1"
              autoComplete="off"
            />
            <Button type="submit" variant="accent" size="lg">
              Tafuta
            </Button>
          </form>
        </Container>
      </section>

      <section aria-labelledby="makundi-title" className="py-16">
        <Container className="space-y-8">
          <h2 id="makundi-title" className="text-3xl">
            Chagua kundi la magonjwa
          </h2>
          <ul className="grid gap-6 md:grid-cols-3">
            {CATEGORIES.map(({ key, title, text, icon: Icon }) => (
              <li key={key}>
                <Link to={`/magonjwa?category=${key}`} className="group block h-full rounded-2xl">
                  <Card className="flex h-full flex-col space-y-4 p-8 transition-colors group-hover:border-primary/40">
                    <Icon aria-hidden="true" className="h-10 w-10 text-primary" />
                    <h3 className="text-2xl">{title}</h3>
                    <p className="text-muted">{text}</p>
                    <span className="mt-auto inline-flex items-center gap-2 font-semibold text-primary">
                      Angalia magonjwa
                      <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="hospitali-title" className="pb-16">
        <Container>
          <Card className="flex flex-col items-start gap-6 p-8 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <MapPin aria-hidden="true" className="mt-1 h-8 w-8 shrink-0 text-primary" />
              <div className="space-y-2">
                <h2 id="hospitali-title" className="text-2xl">
                  Hospitali zilizo karibu nawe
                </h2>
                <p className="max-w-xl text-muted">
                  Tazama hospitali za serikali na za kibinafsi kwenye ramani, ujue umbali, saa za kazi na namba ya simu.
                </p>
              </div>
            </div>
            <Link to="/hospitali?locate=1" className={buttonClasses("primary", "lg", "shrink-0")}>
              Tafuta hospitali
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>
          </Card>
        </Container>
      </section>
    </>
  );
}