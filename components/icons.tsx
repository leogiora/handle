import {
  ArrowRight,
  Pause,
  Play as PlayIcon,
  SquaresFour,
  WarningCircle,
  X,
} from "@phosphor-icons/react/ssr";
import { ANDLE, H } from "./marca";

// One icon family (Phosphor) at one weight across the page.

// two arrows on one track: on hover one leaves to the right as the other comes in (CSS, .seta)
export const Seta = () => (
  <span className="seta" aria-hidden>
    <ArrowRight size={17} weight="bold" />
    <ArrowRight size={17} weight="bold" />
  </span>
);
export const Play = () => <PlayIcon aria-hidden size={14} weight="fill" />;
export const Pausa = () => <Pause aria-hidden size={14} weight="fill" />;
export const Grade = () => <SquaresFour aria-hidden size={16} weight="fill" />;
export const Close = () => <X aria-hidden size={18} weight="bold" />;
export const Warn = () => (
  <WarningCircle aria-hidden size={16} weight="bold" className="shrink-0" />
);

// The page's one call to action, always pointing at the form
export const Cta = ({ children }: { children: React.ReactNode }) => (
  <a href="/#contato" className="btn">
    {children}
    <Seta />
  </a>
);

// The H alone: the grip of the handle
export const Mark = () => (
  <svg viewBox="36 32 184 192" fill="currentColor" aria-hidden>
    <path fillRule="evenodd" d={H} />
  </svg>
);

// the same H as a CSS mask: a window with whatever plays behind it
export const molde = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='36 32 184 192'><path fill-rule='evenodd' d='${H}'/></svg>`,
)}")`;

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
