import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-frame";

export const Route = createFileRoute("/impressum")({ component: Impressum });

function Impressum() {
  return (
    <div className="bg-bg text-fg">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-12 md:px-8 md:py-16">
        <h1 className="font-papier text-4xl font-semibold">Impressum</h1>
        <section className="mt-8 space-y-3 leading-relaxed">
          <h2 className="text-lg font-semibold">Angaben gemäß § 5 DDG</h2>
          <p>
            Oliver Maicher – Pentester und Gründer
            <br />
            c/o alpha:soft Einzelunternehmen Oliver Maicher
            <br />
            Edith-Stein-Str. 5
            <br />
            63762 Großostheim
          </p>
          <p>
            <strong>Vertreten durch:</strong> Oliver Maicher
          </p>
          <p>
            <strong>Kontakt:</strong>{" "}
            <a className="underline" href="mailto:info@olivermaicher.eu">
              info@olivermaicher.eu
            </a>
            <br />
            Anfragen:{" "}
            <a className="underline" href="mailto:hi@olivermaicher.eu">
              hi@olivermaicher.eu
            </a>
          </p>
          <p>
            <strong>Umsatzsteuer-ID:</strong> DE330940318
          </p>
        </section>
        <section className="mt-8 space-y-3 leading-relaxed">
          <h2 className="text-lg font-semibold">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
          <p>
            Oliver Maicher
            <br />
            Gertrud-Bäumer-Str. 36
            <br />
            72074 Tübingen
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
