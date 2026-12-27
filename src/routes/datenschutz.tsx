import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-frame";

export const Route = createFileRoute("/datenschutz")({ component: Datenschutz });

function Datenschutz() {
  return (
    <div className="bg-bg text-fg">
      <SiteHeader />
      <main className="mx-auto max-w-3xl space-y-6 px-5 py-12 leading-relaxed md:px-8 md:py-16">
        <h1 className="font-papier text-4xl font-semibold">Datenschutz</h1>
        <p>
          Verantwortlicher: Oliver Maicher, c/o alpha:soft Einzelunternehmen Oliver Maicher,
          Edith-Stein-Str. 5, 63762 Großostheim,{" "}
          <a className="underline" href="mailto:info@olivermaicher.eu">
            info@olivermaicher.eu
          </a>
          .
        </p>
        <p>
          Zwei Formulare auf dieser Seite. Die Anfrage fragt E-Mail und System ab. Welche Leistung
          gemeint ist, wird mitgeschickt. Das zweite Formular fragt nur die E-Mail für den Musterbericht.
          Optional können Sie dort den Newsletter ankreuzen. Ich nutze die Anfrage, um zu
          antworten und gegebenenfalls eine Rechnung zu stellen, und die E-Mail des
          Musterberichts, um Ihnen das Beispiel zu schicken. Rechtsgrundlage ist Art. 6 Abs. 1
          lit. b DSGVO.
        </p>
        <p>
          Der Versand geht an meinen eigenen Server und von dort in mein Postfach. Danach
          liegen die Angaben bei mir. Rechnungen bewahre ich auf, solange das Handels- und
          Steuerrecht das verlangt. Eine Anfrage ohne Auftrag und eine Musterbericht-Adresse
          ohne weitere Korrespondenz lösche ich, sobald die Sache erledigt ist, sofern keine
          Aufbewahrung entgegensteht.
        </p>
        <p>
          Ist das Newsletter-Kästchen gesetzt, merke ich mir die Adresse zusammen mit dieser
          Anfrage. Einen Newsletter erhalten Sie erst, nachdem Sie eine gesonderte E-Mail von
          mir bestätigt haben. Ohne diese Bestätigung gibt es keinen Newsletter. Das Kästchen
          ist nicht vorausgewählt. Rechtsgrundlage für den Versand nach der Bestätigung ist
          Art. 6 Abs. 1 lit. a DSGVO. Die Einwilligung können Sie jederzeit widerrufen, etwa
          an info@olivermaicher.eu.
        </p>
        <p>
          Steht in dem Link, über den Sie kommen, ein Kampagnenparameter (utm_source und,
          falls vorhanden, utm_medium, utm_campaign, utm_content, utm_term), speichere ich ihn
          mit der jeweiligen Anfrage. So sehe ich, welcher Kanal die Anfrage gebracht hat.
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Es werden keine Analyse-Cookies
          gesetzt und kein weiteres Tracking-Unternehmen eingebunden.
        </p>
        <p>
          Sie haben Recht auf Auskunft, Berichtigung, Löschung, Einschränkung und
          Datenübertragbarkeit, sowie ein Beschwerderecht bei einer Aufsichtsbehörde.
          Zuständig ist das Bayerische Landesamt für Datenschutzaufsicht.
        </p>
        <p>
          Die ausführlichere Erklärung der übrigen Auftritte steht in der{" "}
          <a className="underline" href="https://olivermaicher.eu/privacy.html">
            Datenschutzerklärung auf olivermaicher.eu
          </a>
          .
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
