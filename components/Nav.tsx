"use client";

const links = [
  { href: "#entries", label: "Systems" },
  { href: "#record", label: "Record" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-bg/80 border-b border-edge">
      <nav className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
        <a
          href="#top"
          className="font-mono text-xs tracking-[0.25em] uppercase text-muted folio-number focus-ring hover:text-cyan transition-colors"
        >
          console://jas
        </a>

        <ul className="hidden sm:flex items-center gap-8 font-mono text-xs uppercase tracking-[0.15em]">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-text/80 hover:text-cyan transition-colors focus-ring after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-cyan after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="mailto:jeffraesapla24@gmail.com"
          className="font-mono text-xs uppercase tracking-[0.15em] border border-edge px-3 py-1.5 rounded-full hover:border-cyan/60 hover:text-cyan transition-colors focus-ring"
        >
          Say hello
        </a>
      </nav>
    </header>
  );
}