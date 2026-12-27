import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/site-frame";

export const Route = createFileRoute("/")({ component: Home });

const FORM_URL = "https://ai.olivermaicher.eu/ARTEX";

const MINI = "Mini-KI-Pentest, 99 Euro";
const VOLL = "KI-Pentest, 1000 Euro";
const COMPLIANCE = "Manuell plus KI, Compliance-Pentest";

type Utm = {
  source: string;
  medium: string;
  campaign: string;
  content: string;
  term: string;
};

const emptyUtm: Utm = { source: "", medium: "", campaign: "", content: "", term: "" };

function Home() {
  const [leistung, setLeistung] = useState(MINI);
  const utm = useUtm();

  return (
    <div id="oben" className="bg-bg text-fg">
      <SiteHeader />
      <main>
        <Hero onMini={() => setLeistung(MINI)} />
        <When />
        <Sample utm={utm} />
        <Offers
          onMini={() => setLeistung(MINI)}
          onFull={() => setLeistung(VOLL)}
          onCompliance={() => setLeistung(COMPLIANCE)}
        />
        <Scope />
        <Steps />
        <Auditors />
        <Person />
        <Faq />
        <RequestForm leistung={leistung} utm={utm} />
        <iframe name="muster-ziel" title="Formularziel" className="hp" />
        <iframe name="anfrage-ziel" title="Formularziel" className="hp" />
      </main>
      <SiteFooter />
    </div>
  );
}

function useUtm() {
  const [utm, setUtm] = useState<Utm>(emptyUtm);
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setUtm({
      source: query.get("utm_source") ?? "",
      medium: query.get("utm_medium") ?? "",
      campaign: query.get("utm_campaign") ?? "",
      content: query.get("utm_content") ?? "",
      term: query.get("utm_term") ?? "",
    });
  }, []);
  return utm;
}

function Hero({ onMini }: { onMini: () => void }) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-16">
      <div className="flex items-center gap-3">
        <img
          src="/brand/oliver.jpg"
          alt="Oliver Maicher"
          className="size-14 rounded-full object-cover object-top"
        />
        <p className="text-sm font-semibold text-pink-deep">Der Hacker mit der weißen Weste</p>
      </div>
      <h1 className="font-papier mt-4 max-w-3xl text-4xl leading-tight font-semibold tracking-tight text-balance md:text-5xl">
        Wie angreifbar sind Ihre Systeme?
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        Für Geschäftsführung und ISB im Mittelstand: automatisierter KI-Check von außen mit
        verständlichem Bericht. Ab 99&nbsp;€ zzgl. USt.
      </p>
      <p className="mt-4 text-sm font-semibold">
        Ehemals Pentester bei der SySS · Selbstständig seit 2020 · BAFA-gelisteter Berater
      </p>
      <p className="mt-3 text-base">Sie zahlen nur, wenn Sie zufrieden sind.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href="#anfrage"
          onClick={onMini}
          className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-5 font-semibold text-accent-fg"
        >
          Mini-KI-Pentest anfragen
        </a>
        <a
          href="#muster"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink px-5 font-semibold"
        >
          Musterbericht ansehen
        </a>
      </div>
    </section>
  );
}

function When() {
  const items = [
    "Ihr Auditor fragt nach einem ersten Beleg.",
    "Ein Kunde schickt einen Sicherheitsfragebogen.",
    "Ihre Cyberversicherung fragt nach.",
    "Ihr neues System geht live.",
  ];
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
        <h2 className="font-papier text-3xl font-semibold tracking-tight">Wann Sie das brauchen</h2>
        <ul className="mt-6 max-w-2xl space-y-3 text-lg">
          {items.map((item) => (
            <li key={item} className="border-t border-line pt-3">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-2xl text-muted">
          Der KI-Check ist kein formelles Audit und kein Zertifikat.
        </p>
      </div>
    </section>
  );
}

function Sample({ utm }: { utm: Utm }) {
  return (
    <section id="muster" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 md:grid-cols-2 md:px-8 md:py-16">
        <div>
          <h2 className="font-papier text-3xl font-semibold tracking-tight">So sieht Ihr Bericht aus</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Ein Beispiel, keine Kundendaten. Das System und die Funde sind erfunden. Tragen Sie Ihre E-Mail ein, dann können Sie den Musterbericht laden.
          </p>
        </div>
        <SampleForm utm={utm} />
      </div>
    </section>
  );
}

function SampleForm({ utm }: { utm: Utm }) {
  const post = useQuietPost();
  return (
    <div className="rounded-3xl border border-line border-l-8 border-l-pink bg-surface p-6">
      {post.status === "ok" ? (
        <div role="status">
          <p className="text-lg leading-relaxed">Danke. Den Musterbericht können Sie jetzt laden.</p>
          <a
            href="/musterbericht.pdf"
            className="mt-4 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-5 font-semibold text-accent-fg"
          >
            Musterbericht herunterladen
          </a>
        </div>
      ) : (
        <form
          className="relative space-y-3"
          action={FORM_URL}
          method="POST"
          target="muster-ziel"
          onSubmit={post.onSubmit}
        >
          <Field label="E-Mail" name="email" type="email" autoComplete="email" required />
          <label className="flex items-start gap-3 text-sm leading-relaxed font-normal">
            <input className="mt-1 size-5 shrink-0" type="checkbox" name="newsletter" value="ja" />
            <span>Ja, ich möchte den Newsletter erhalten. Abmeldung jederzeit möglich.</span>
          </label>
          <Honeypot />
          <UtmFields utm={utm} />
          <input type="hidden" name="_subject" value="Musterbericht" />
          <input type="hidden" name="seite" value="Musterbericht" />
          <button
            type="submit"
            className="min-h-12 w-full rounded-full bg-accent px-5 font-semibold text-accent-fg"
          >
            Musterbericht erhalten
          </button>
        </form>
      )}
    </div>
  );
}

function Offers({
  onMini,
  onFull,
  onCompliance,
}: {
  onMini: () => void;
  onFull: () => void;
  onCompliance: () => void;
}) {
  return (
    <section id="angebote" className="scroll-mt-24 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-4 px-5 py-14 md:px-8 md:py-16 lg:grid-cols-3">
        <article className="rounded-3xl border border-line border-l-8 border-l-pink bg-bg p-6">
          <h2 className="font-papier text-2xl font-semibold">Mini-KI-Pentest</h2>
          <p className="font-papier mt-3 text-4xl font-semibold">
            99 € <span className="text-lg font-semibold">zzgl. USt.</span>
          </p>
          <p className="mt-4 leading-relaxed">
            KI-Pentester auf dem aktuellen Stand. Der Bericht geht so weit, wie 99 € an Tokens reichen.
          </p>
          <a
            href="#anfrage"
            onClick={onMini}
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-5 font-semibold text-accent-fg"
          >
            Mini-KI-Pentest anfragen
          </a>
        </article>
        <article className="rounded-3xl border border-line bg-bg p-6">
          <h2 className="font-papier text-2xl font-semibold">KI-Pentest</h2>
          <p className="font-papier mt-3 text-4xl font-semibold">
            1.000 € <span className="text-lg font-semibold">zzgl. USt.</span>
          </p>
          <ul className="mt-4 space-y-2 leading-relaxed">
            <li>Ein System, nur von außen.</li>
            <li>Von außen erreichbare Teile und Formulare im vereinbarten Rahmen.</li>
            <li>Risikobewertung, Beschreibung und nächste Schritte als PDF.</li>
          </ul>
          <p className="mt-4 font-semibold">Bericht in 5 Werktagen.</p>
          <p className="mt-2 text-muted">Sie zahlen nur, wenn Sie zufrieden sind.</p>
          <a
            href="#anfrage"
            onClick={onFull}
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-ink px-5 font-semibold"
          >
            Unverbindlich anfragen
          </a>
        </article>
        <article className="rounded-3xl border border-line bg-bg p-6">
          <h2 className="font-papier text-2xl font-semibold">Manuell plus KI</h2>
          <p className="mt-3 text-lg font-semibold leading-snug">Voller Pentest für Compliance</p>
          <p className="mt-4 leading-relaxed">
            Für Nachweise, bei denen ein Pentest verlangt oder üblich ist: PCI DSS, DORA für bestimmte
            Finanzunternehmen, TISAX je nach Ziel, NIS2 und ISO 27001.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Für förderfähige Beratung können kleine und mittlere Unternehmen einen BAFA-Zuschuss von
            mindestens 50 % beantragen, maximal 2.800 € (1.750 € bei 50 %). Den Antrag stellen Sie vor Beginn.
          </p>
          <a
            href="#anfrage"
            onClick={onCompliance}
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-ink px-5 font-semibold"
          >
            Unverbindlich anfragen
          </a>
        </article>
      </div>
    </section>
  );
}

function Scope() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-16">
        <div>
          <h2 className="font-papier text-3xl font-semibold tracking-tight">Was Sie bekommen</h2>
          <ul className="mt-6 space-y-3 text-lg leading-relaxed">
            <li>KI-Pentest eines Systems, von außen.</li>
            <li>Gefundene Punkte mit Risikobewertung.</li>
            <li>Verständliche Beschreibung, nicht nur ein Scanner-Dump.</li>
            <li>Konkrete Empfehlungen, was als Nächstes zu tun ist.</li>
            <li>Ein PDF per E-Mail.</li>
          </ul>
        </div>
        <div>
          <h2 className="font-papier text-3xl font-semibold tracking-tight">Was das nicht ist</h2>
          <ul className="mt-6 space-y-3 text-lg leading-relaxed text-muted">
            <li>Kein manueller Penetrationstest.</li>
            <li>Kein internes Netz, kein Active Directory.</li>
            <li>Kein formelles Audit und kein Zertifikat.</li>
            <li>Kein Abo.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const steps = [
    ["Anfragen", "E-Mail, System und welche der drei Leistungen Sie wollen."],
    ["Prüfung", "Ich prüfe das genannte System automatisiert und nur im vereinbarten Rahmen."],
    ["Rechnung", "Die Rechnung enthält die Zufriedenheitsgarantie. Den Bericht gibt es als PDF."],
    ["Überweisung", "Sie überweisen nur, wenn Sie zufrieden sind. Die IBAN steht auf der Rechnung."],
  ];
  return (
    <section id="ablauf" className="scroll-mt-24 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
        <h2 className="font-papier text-3xl font-semibold tracking-tight">So läuft es</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-4">
          {steps.map(([title, text], index) => (
            <li key={title} className="border-t-4 border-t-pink pt-4">
              <p className="font-papier text-2xl font-semibold">{index + 1}</p>
              <h3 className="mt-2 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Auditors() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
        <div className="max-w-2xl border-l-8 border-l-pink pl-6">
          <h2 className="font-papier text-3xl font-semibold tracking-tight">Für Auditoren</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Sie empfehlen, ich prüfe. Schicken Sie Mandanten hierher, die einen
            ersten Beleg brauchen. Den manuellen Pentest beauftragen wir danach separat.
          </p>
          <a
            href="#muster"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full border border-ink px-5 font-semibold"
          >
            Musterbericht ansehen
          </a>
        </div>
      </div>
    </section>
  );
}

function Person() {
  const facts = [
    "Ehemals Pentester bei der SySS GmbH",
    "Gewerblich tätig seit 2020",
    "Bachelor of Science Informatik, Hochschule der Medien",
    "Stipendiat und Alumnus der Baden-Württemberg Stiftung",
    "BAFA-gelisteter Berater für förderfähige Beratungen",
    "Eigener Podcast zu den Themen, an denen ich arbeite",
  ];
  return (
    <section id="person" className="scroll-mt-24 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 py-14 md:grid-cols-12 md:px-8 md:py-16">
        <img
          src="/brand/oliver.jpg"
          alt="Oliver Maicher in der weißen Weste"
          className="aspect-square w-36 rounded-3xl object-cover object-top md:col-span-3 md:w-full"
        />
        <div className="md:col-span-9">
          <h2 className="font-papier text-3xl font-semibold tracking-tight">Wer prüft</h2>
          <ul className="mt-6 space-y-2">
            {facts.map((fact) => (
              <li key={fact} className="border-t border-line py-2">
                {fact}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Ausgewählte Arbeit, ohne Kundennamen: Webanwendungen in der Automobilbranche,
            Absicherung einer SIP-Telefonie. Ergebnis jeweils ein Bericht, den die
            Technik umsetzen kann.
          </p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    [
      "Ist das ein manueller Penetrationstest?",
      "Der Mini-KI-Pentest und der KI-Pentest prüfen automatisiert von außen. Der volle Pentest für Compliance ist manuell plus KI und wird extra beauftragt.",
    ],
    [
      "Wann überweise ich?",
      "Die Rechnung enthält die Zufriedenheitsgarantie. Sie überweisen nur, wenn Sie zufrieden sind. Es gibt keine Rückzahlung, weil vor der Zufriedenheit kein Geld fließt.",
    ],
    [
      "Was ist der Mini-KI-Pentest?",
      "Der Einstieg für 99 € zzgl. USt. Ein KI-Pentester auf dem aktuellen Stand. Der Bericht geht so weit, wie 99 € an Tokens reichen.",
    ],
    [
      "Wie schnell kommt eine Antwort?",
      "Auf die Anfrage melde ich mich in der Regel innerhalb eines Werktags.",
    ],
    [
      "Arbeitet ein Auditor mit Ihnen?",
      "Ja. Auditoren schicken Mandanten auf den Mini-KI-Pentest, den KI-Pentest oder den vollen Pentest für Compliance.",
    ],
  ];
  return (
    <section className="border-t border-line bg-surface">
      <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-16">
        <h2 className="font-papier text-3xl font-semibold tracking-tight">Fragen</h2>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {items.map(([question, answer]) => (
            <details key={question} className="py-4">
              <summary className="cursor-pointer text-lg font-semibold">{question}</summary>
              <p className="mt-3 leading-relaxed text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function RequestForm({ leistung, utm }: { leistung: string; utm: Utm }) {
  const post = useQuietPost();
  return (
    <section id="anfrage" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-xl px-5 py-14 md:px-8 md:py-16">
        <h2 className="font-papier text-3xl font-semibold tracking-tight">Anfrage</h2>
        {post.status === "ok" ? (
          <div className="mt-6">
            <p role="status" className="text-lg leading-relaxed">
              Danke. Ich melde mich in der Regel innerhalb eines Werktags.
            </p>
            <p className="mt-3">Sie zahlen nur, wenn Sie zufrieden sind.</p>
          </div>
        ) : (
          <form
            className="relative mt-6 space-y-3"
            action={FORM_URL}
            method="POST"
            target="anfrage-ziel"
            onSubmit={post.onSubmit}
          >
            <Field label="E-Mail" name="email" type="email" autoComplete="email" required />
            <Field label="System" name="system" autoComplete="url" required placeholder="https://" />
            <input type="hidden" name="leistung" value={leistung} />
            <Honeypot />
            <UtmFields utm={utm} />
            <input type="hidden" name="_subject" value="Anfrage KI-Pentest" />
            <input type="hidden" name="seite" value="Anfrage" />
            <button
              type="submit"
              className="min-h-12 w-full rounded-full bg-accent px-5 font-semibold text-accent-fg"
            >
              Unverbindlich anfragen
            </button>
            <p className="text-sm leading-relaxed">Sie zahlen nur, wenn Sie zufrieden sind.</p>
          </form>
        )}
      </div>
    </section>
  );
}

function useQuietPost() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    const data = new FormData(event.currentTarget);
    if (String(data.get("_gotcha") || "").trim()) {
      event.preventDefault();
      setStatus("ok");
      return;
    }
    window.setTimeout(() => setStatus("ok"), 400);
  }

  return { status, onSubmit };
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
  placeholder,
  hint,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      {hint ? <span className="mt-0.5 block font-normal text-muted">{hint}</span> : null}
      <input
        className="mt-1 min-h-12 w-full rounded-xl border border-line bg-paper px-3 text-base font-normal"
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        placeholder={placeholder}
      />
    </label>
  );
}

function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>
        Nicht ausfüllen
        <input name="_gotcha" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

function UtmFields({ utm }: { utm: Utm }) {
  return (
    <>
      <input type="hidden" name="utm_source" value={utm.source} />
      <input type="hidden" name="utm_medium" value={utm.medium} />
      <input type="hidden" name="utm_campaign" value={utm.campaign} />
      <input type="hidden" name="utm_content" value={utm.content} />
      <input type="hidden" name="utm_term" value={utm.term} />
    </>
  );
}

