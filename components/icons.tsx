import {
  ArrowRight,
  Check as CheckIcon,
  Pause,
  Play as PlayIcon,
  Plus as PlusIcon,
  WarningCircle,
  X,
} from "@phosphor-icons/react/ssr";
import { ANDLE, H } from "./marca";

// One icon family (Phosphor, bold) at one weight across the page.

export const Arrow = () => <ArrowRight aria-hidden size={18} weight="bold" />;

export const Play = () => <PlayIcon aria-hidden size={18} weight="fill" />;

// Pauses the moving stage: rotation and background videos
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
    aria-label={paused ? "Retomar as animações" : "Pausar as animações"}
    className={`vidro grid size-11 cursor-pointer place-items-center rounded-full text-white transition-colors hover:text-gold ${className}`}
  >
    {paused ? (
      <PlayIcon aria-hidden size={16} weight="fill" />
    ) : (
      <Pause aria-hidden size={16} weight="fill" />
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

// Pill with its own round key inside. `cor` paints the pill, the key takes the opposite
export const pilula =
  "group inline-flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-full py-1.5 pr-1.5 pl-6 text-[1.0625rem] max-[24.4rem]:gap-2 max-[24.4rem]:pl-5 max-[24.4rem]:text-base sm:gap-5 sm:pl-7 sm:text-lg font-medium whitespace-nowrap transition-[scale,box-shadow,background-color] duration-500 active:scale-[0.97]";

export const Tecla = ({
  className = "bg-ink text-gold",
  children = <Arrow />,
}: {
  className?: string;
  children?: React.ReactNode;
}) => (
  <span
    className={`grid size-11 shrink-0 place-items-center rounded-full transition-[translate,scale] duration-500 group-hover:translate-x-0.5 group-hover:scale-[1.06] ${className}`}
  >
    {children}
  </span>
);

// The page's one call to action, always pointing at the form
export const Cta = ({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <a href="#contato" className={`${pilula} ouro ${className}`}>
    {children}
    <Tecla />
  </a>
);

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
      d={`M0 0 L22 0 L22 39 L58 39 L58 0 L80 0 L80 100 L58 100 L58 61 L22 61 L22 100 L0 100 Z ${ANDLE}`}
    />
  </svg>
);
