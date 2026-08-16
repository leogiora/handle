export default function Footer() {
  return (
    <footer className="section-invert flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-border px-5 py-10 text-sm text-muted-foreground sm:px-14">
      <span className="font-[family-name:var(--font-display)] text-base text-foreground">
        HANDLE<sup className="relative -top-[0.7em] text-[0.5em]">®</sup>
      </span>
      <p>Estúdio digital · landing · frontend · backend · UI/UX · vídeo · marketing</p>
      <a href="#top" className="transition-colors hover:text-foreground">
        Topo ↑
      </a>
    </footer>
  );
}
