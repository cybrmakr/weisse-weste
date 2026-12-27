export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <a href="/#oben" className="flex min-h-11 items-center gap-3">
          <img src="/brand/weste.png" alt="" className="size-10 rounded-lg" />
          <span className="hidden text-sm leading-tight font-semibold sm:block">
            Oliver Maicher
            <span className="block font-normal text-muted">Weiße Weste</span>
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex" aria-label="Abschnitte">
          <a href="/#anfrage" className="hover:text-pink-deep">
            Anfrage
          </a>
          <a href="/#ablauf" className="hover:text-pink-deep">
            Ablauf
          </a>
          <a href="/#person" className="hover:text-pink-deep">
            Person
          </a>
        </nav>
        <a
          href="/#anfrage"
          className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-accent px-4 text-sm font-semibold text-accent-fg"
        >
          Mini-KI-Pentest anfragen
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-2 md:px-8">
        <div>
          <p className="font-semibold">Oliver Maicher</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            alpha:soft Einzelunternehmen
            <br />
            USt-IdNr. DE330940318
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            <a className="underline decoration-line underline-offset-4" href="mailto:hi@olivermaicher.eu">
              hi@olivermaicher.eu
            </a>
            <br />
            <a className="underline decoration-line underline-offset-4" href="tel:+4915144959213">
              +49 1514 4959213
            </a>
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Direkt</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a className="underline decoration-line underline-offset-4" href="https://www.linkedin.com/in/oliver-maicher">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="underline decoration-line underline-offset-4" href="https://open.spotify.com/show/7rCHlv8CUgjrHyEbaA5Z6B">
                Podcast
              </a>
            </li>
            <li>
              <a className="underline decoration-line underline-offset-4" href="https://pentest.olivermaicher.eu">
                Manueller Pentest
              </a>
            </li>
          </ul>
          <p className="mt-6 flex gap-4 text-sm">
            <a className="underline decoration-line underline-offset-4" href="/impressum">
              Impressum
            </a>
            <a className="underline decoration-line underline-offset-4" href="/datenschutz">
              Datenschutz
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
