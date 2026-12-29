import {
  ArrowRight,
  Check as CheckIcon,
  Pause,
  Play as PlayIcon,
  Plus as PlusIcon,
  WarningCircle,
  X,
} from "@phosphor-icons/react/ssr";

// One icon family (Phosphor, bold) at one weight across the page.
export const Arrow = () => <ArrowRight aria-hidden size={18} weight="bold" />;

export const Play = () => <PlayIcon aria-hidden size={18} weight="fill" />;

// Anything that moves by itself for more than 5 s can be stopped
export const PauseButton = ({
  paused,
  onClick,
  className = "",
}: {
  paused: boolean;
  onClick: () => void;
  className?: string;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={paused ? "Tocar vídeo de fundo" : "Pausar vídeo de fundo"}
    className={`absolute right-5 z-10 grid size-11 cursor-pointer place-items-center bg-ink text-white transition-colors hover:text-gold md:right-[clamp(1.5rem,3.2vw,3.5rem)] ${className}`}
  >
    {paused ? (
      <PlayIcon aria-hidden size={18} weight="fill" />
    ) : (
      <Pause aria-hidden size={18} weight="fill" />
    )}
  </button>
);

export const Check = () => (
  <CheckIcon aria-hidden size={18} weight="bold" className="shrink-0" />
);

export const Close = () => <X aria-hidden size={20} weight="bold" />;

export const Warn = () => (
  <WarningCircle aria-hidden size={16} weight="bold" className="shrink-0" />
);

export const Plus = ({ className = "" }: { className?: string }) => (
  <PlusIcon aria-hidden size={18} weight="bold" className={className} />
);

// The page's one call to action, always pointing at the form
export const Cta = ({
  className,
  children,
}: {
  className: string;
  children: React.ReactNode;
}) => (
  <a
    href="#contato"
    className={`group inline-flex min-h-12 items-center justify-between gap-4 px-5 font-display text-lg whitespace-nowrap uppercase transition-transform active:scale-[0.98] ${className}`}
  >
    {children}
    <span className="transition-transform group-hover:translate-x-1">
      <Arrow />
    </span>
  </a>
);

const H =
  "M36 32 H100 V108 H156 V32 H220 V224 H156 V148 H100 V224 H36 Z M62 50 H74 A4 4 0 0 1 78 54 V74 A4 4 0 0 1 74 78 H62 A4 4 0 0 1 58 74 V54 A4 4 0 0 1 62 50 Z M62 114 H74 A4 4 0 0 1 78 118 V138 A4 4 0 0 1 74 142 H62 A4 4 0 0 1 58 138 V118 A4 4 0 0 1 62 114 Z M62 178 H74 A4 4 0 0 1 78 182 V202 A4 4 0 0 1 74 206 H62 A4 4 0 0 1 58 202 V182 A4 4 0 0 1 62 178 Z M182 50 H194 A4 4 0 0 1 198 54 V74 A4 4 0 0 1 194 78 H182 A4 4 0 0 1 178 74 V54 A4 4 0 0 1 182 50 Z M182 114 H194 A4 4 0 0 1 198 118 V138 A4 4 0 0 1 194 142 H182 A4 4 0 0 1 178 138 V118 A4 4 0 0 1 182 114 Z M182 178 H194 A4 4 0 0 1 198 182 V202 A4 4 0 0 1 194 206 H182 A4 4 0 0 1 178 202 V182 A4 4 0 0 1 182 178 Z";

// The H alone: the grip of the handle
export const Mark = () => (
  <svg viewBox="36 32 184 192" fill="currentColor" aria-hidden>
    <path fillRule="evenodd" d={H} />
  </svg>
);

// Handle horizontal lockup (logo/handle/final/handle-horizontal.svg), drawn in currentColor
export const Logo = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 783.68 192"
    fill="currentColor"
    role="img"
    aria-label="Handle"
    className={className}
  >
    <path fillRule="evenodd" transform="translate(-36 -32)" d={H} />
    <path
      fillRule="evenodd"
      transform="translate(248 48) scale(0.96)"
      d="M0 0 L22 0 L22 39 L58 39 L58 0 L80 0 L80 100 L58 100 L58 61 L22 61 L22 100 L0 100 Z M102 100 L102 18 L120 0 L164 0 L182 18 L182 100 L160 100 L160 64 L124 64 L124 100 Z M124 22 L160 22 L160 42 L124 42 Z M204 100 L204 0 L228.5 0 L262 58 L262 0 L284 0 L284 100 L259.5 100 L226 42 L226 100 Z M306 0 L364 0 L386 22 L386 78 L364 100 L306 100 Z M328 22 L356 22 L364 30 L364 70 L356 78 L328 78 Z M408 0 L430 0 L430 78 L472 78 L472 100 L408 100 Z M494 0 L558 0 L558 22 L516 22 L516 39 L550 39 L550 61 L516 61 L516 78 L558 78 L558 100 L494 100 Z"
    />
  </svg>
);
