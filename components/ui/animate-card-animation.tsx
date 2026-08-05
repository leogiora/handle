"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Card {
  id: number;
  contentType: 1 | 2 | 3;
}

// ponytail: conteúdo placeholder (grayscale combina com a paleta e nunca quebra).
// Troque por projetos reais quando tiver.
const cardData = {
  1: {
    title: "Vértice",
    description: "Landing — SaaS fintech",
    image: "https://picsum.photos/seed/orbita-landing/1200/760?grayscale",
  },
  2: {
    title: "Ateliê Norte",
    description: "Identidade + site institucional",
    image: "https://picsum.photos/seed/orbita-brand/1200/760?grayscale",
  },
  3: {
    title: "Curta Mare",
    description: "Captação + edição de vídeo",
    image: "https://picsum.photos/seed/orbita-video/1200/760?grayscale",
  },
} as const;

const initialCards: Card[] = [
  { id: 1, contentType: 1 },
  { id: 2, contentType: 2 },
  { id: 3, contentType: 3 },
];

const positionStyles = [
  { scale: 1, y: 12 },
  { scale: 0.95, y: -16 },
  { scale: 0.9, y: -44 },
];

const exitAnimation = { y: 340, scale: 1, zIndex: 10 };
const enterAnimation = { y: -16, scale: 0.9 };

function CardContent({ contentType }: { contentType: 1 | 2 | 3 }) {
  const data = cardData[contentType];

  return (
    <div className="flex h-full w-full flex-col gap-4">
      <div className="flex h-[200px] w-full items-center justify-center overflow-hidden rounded-xl outline -outline-offset-1 outline-black/10">
        <img src={data.image} alt={data.title} className="h-full w-full select-none object-cover" />
      </div>
      <div className="flex w-full items-center justify-between gap-2 px-3 pb-6">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate font-medium text-[#1a1917]">{data.title}</span>
          <span className="text-[#726e65]">{data.description}</span>
        </div>
        {/* Colors frozen as literal hex — this card stack is exempt from palette changes. */}
        <button className="flex h-11 shrink-0 cursor-pointer select-none items-center gap-0.5 rounded-full bg-[#1a1917] pl-4 pr-3 text-sm font-medium text-[#f4f2ed]">
          Ver
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
            <path d="M9.5 18L15.5 12L9.5 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function AnimatedCard({ card, index, isAnimating }: { card: Card; index: number; isAnimating: boolean }) {
  const { scale, y } = positionStyles[index] ?? positionStyles[2];
  const zIndex = index === 0 && isAnimating ? 10 : 3 - index;
  const exitAnim = index === 0 ? exitAnimation : undefined;
  const initialAnim = index === 2 ? enterAnimation : undefined;

  return (
    <motion.div
      key={card.id}
      initial={initialAnim}
      animate={{ y, scale }}
      exit={exitAnim}
      transition={{ type: "spring", duration: 1, bounce: 0 }}
      style={{ zIndex, left: "50%", x: "-50%", bottom: 0 }}
      className="absolute flex h-[280px] w-[324px] items-center justify-center overflow-hidden rounded-t-xl border-x border-t border-[#dcd8ce] bg-[#fbfaf7] p-1 shadow-lg will-change-transform sm:w-[512px]"
    >
      <CardContent contentType={card.contentType} />
    </motion.div>
  );
}

export default function AnimatedCardStack() {
  const [cards, setCards] = useState(initialCards);
  const [isAnimating, setIsAnimating] = useState(false);
  const [nextId, setNextId] = useState(4);

  const handleAnimate = () => {
    setIsAnimating(true);
    const nextContentType = ((cards[2].contentType % 3) + 1) as 1 | 2 | 3;
    setCards([...cards.slice(1), { id: nextId, contentType: nextContentType }]);
    setNextId((prev) => prev + 1);
    setIsAnimating(false);
  };

  return (
    <div className="flex w-full flex-col items-center justify-center pt-2">
      <div className="relative h-[380px] w-full overflow-hidden sm:w-[644px]">
        <AnimatePresence initial={false}>
          {cards.slice(0, 3).map((card, index) => (
            <AnimatedCard key={card.id} card={card} index={index} isAnimating={isAnimating} />
          ))}
        </AnimatePresence>
      </div>

      <div className="relative z-10 -mt-px flex w-full items-center justify-center border-t border-[#dcd8ce] py-4">
        <button
          onClick={handleAnimate}
          className="flex h-11 cursor-pointer select-none items-center justify-center gap-1 overflow-hidden rounded-lg border border-[#dcd8ce] bg-[#f4f2ed] px-3 font-medium text-[#1a1917] transition-all hover:bg-[#eae7df]/80 active:scale-[0.98]"
        >
          Próximo trabalho
        </button>
      </div>
    </div>
  );
}
