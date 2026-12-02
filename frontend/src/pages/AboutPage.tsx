import { Container } from "../components/layout/Container";
import { Card } from "../components/ui/Card";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { DISCLAIMER } from "../lib/constants";

export default function AboutPage() {
  useDocumentTitle("Kuhusu");

  return (
    <div className="py-16">
      <Container className="max-w-3xl space-y-8">
        <h1 className="text-4xl">Kuhusu Jua Afya Yangu</h1>

        <Card className="space-y-4 p-8">
          <h2 className="text-2xl">Tunafanya nini?</h2>
          <p>
            Jua Afya Yangu inawasaidia wananchi wa Kenya na Tanzania kuelewa magonjwa ya kawaida kwa Kiswahili rahisi,
            bila maneno magumu ya kitabibu. Kila ugonjwa una maelezo, dalili, sababu, kinga, mwongozo wa matibabu, na
            alama za hatari zinazokuambia lini uende hospitali mara moja.
          </p>
          <p>Pia unaweza kupata hospitali za serikali na za kibinafsi zilizo karibu nawe kwenye ramani.</p>
        </Card>

        <Card className="space-y-4 p-8">
          <h2 className="text-2xl">Jinsi ya kutumia</h2>
          <ol className="list-decimal space-y-2 pl-6">
            <li>Tafuta ugonjwa kwa jina, au chagua kundi, umri au jinsia.</li>
            <li>Soma dalili na alama za hatari.</li>
            <li>Ukiona alama za hatari au una wasiwasi, fungua ukurasa wa hospitali na ubonyeze “Tumia eneo langu”.</li>
          </ol>
        </Card>

        <Card className="space-y-4 p-8">
          <h2 className="text-2xl">Kuhusu aina ya hospitali</h2>
          <p>
            Tunajaribu kutambua kama hospitali ni ya serikali au ya kibinafsi kwa kutumia daftari la vituo vya afya la
            Kenya na majina ya hospitali. Mara nyingine hatuwezi kuwa na uhakika, na hapo huonyeshwa “Aina haijulikani”.
            Piga simu kuthibitisha kabla ya kwenda.
          </p>
        </Card>

        <p className="rounded-2xl bg-primary-tint p-6 font-medium text-ink">{DISCLAIMER}</p>
      </Container>
    </div>
  );
}
