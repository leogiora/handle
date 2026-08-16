export default function Nav() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-50 flex items-center gap-8 border-b border-border/60 bg-background/80 px-5 py-5 backdrop-blur-md sm:px-14"
    >
      <a href="#top" className="font-[family-name:var(--font-display)] text-xl tracking-tight">
        HANDLE<sup className="text-[0.5em] -top-[0.7em] relative">®</sup>
      </a>
      <nav aria-label="Principal" className="ml-auto hidden gap-7 text-sm text-[color:var(--color-ink-soft)] sm:flex">
        {[
          ["Serviços", "#servicos"],
          ["Trabalho", "#trabalho"],
          ["Processo", "#processo"],
          ["Contato", "#contato"],
        ].map(([label, href]) => (
          <a key={href} href={href} className="group relative">
            {label}
            <span className="absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-foreground transition-transform duration-300 ease-[var(--ease-lux)] group-hover:origin-left group-hover:scale-x-100" />
          </a>
        ))}
      </nav>
      <a
        href="#contato"
        className="ml-auto rounded-full border border-border px-4 py-2 text-sm transition-colors duration-300 hover:border-foreground sm:ml-0"
      >
        Iniciar conversa <span aria-hidden>→</span>
      </a>
    </header>
  );
}
