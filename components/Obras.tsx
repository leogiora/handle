"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState, useSyncExternalStore } from "react";
import { Close, Grade, Play, Seta } from "./icons";
import { obras, tipos, type Obra, type Tipo } from "./dados";

// the filter lives in the address (#design), so a service can link straight to its works
const ouve = (cb: () => void) => {
  addEventListener("hashchange", cb);
  return () => removeEventListener("hashchange", cb);
};
const useFiltro = () => {
  const h = useSyncExternalStore(
    ouve,
    () => location.hash.slice(1),
    () => "",
  );
  return tipos.find(([t]) => t === h)?.[0];
};

function Cartao({ o, abrir }: { o: Obra; abrir: (o: Obra) => void }) {
  const video = useRef<HTMLVideoElement>(null);
  return (
    <li data-alto={o.alto}>
      <button
        type="button"
        className="obra"
        aria-label={`${o.pecas ? "Ver" : "Assistir"}: ${o.nome}. ${o.projeto}`}
        onClick={() => abrir(o)}
        // our own files preview in place under a mouse; YouTube ones wait for the click
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") video.current?.play().catch(() => {});
        }}
        onPointerLeave={() => video.current?.pause()}
      >
        <span className="obra-quadro">
          <img
            src={`/trabalhos/${o.id}.webp`}
            alt=""
            loading="lazy"
            style={{ objectPosition: o.foco }}
          />
          {o.src && (
            <video
              ref={video}
              src={o.src}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden
              tabIndex={-1}
            />
          )}
          <span className="redondo">{o.pecas ? <Grade /> : <Play />}</span>
        </span>
        <span className="obra-nome">{o.nome}</span>
        <span className="obra-ficha">
          <small>Projeto</small>
          <span>{o.projeto}</span>
          <small>Fizemos</small>
          <span>{o.feito}</span>
        </span>
      </button>
    </li>
  );
}

// The works, one grid for the home page (`lista`) and for /trabalhos (filters and a closing invite)
export default function Obras({ lista }: { lista?: readonly Obra[] }) {
  const janela = useRef<HTMLDialogElement>(null);
  const [o, setO] = useState<Obra>();
  const filtro = useFiltro();
  const vistas =
    lista ?? (filtro ? obras.filter((x) => x.tipo === filtro) : obras);
  const abrir = (x: Obra) => {
    setO(x);
    janela.current!.showModal();
  };

  return (
    <>
      {!lista && (
        <nav aria-label="Filtrar trabalhos" className="filtros">
          {([["", "Todos"], ...tipos] as [Tipo | "", string][]).map(
            ([t, nome]) => (
              <a
                key={t}
                href={`#${t}`}
                aria-current={t === (filtro ?? "") || undefined}
              >
                {nome}
                <small>
                  {t ? obras.filter((x) => x.tipo === t).length : obras.length}
                </small>
              </a>
            ),
          )}
        </nav>
      )}
      <ul key={filtro} className="obras">
        {vistas.map((x) => (
          <Cartao key={x.id} o={x} abrir={abrir} />
        ))}
        {!lista && (
          <li data-alto>
            <a href="/#contato" className="obra-convite">
              O próximo pode ser o seu.
              <span>
                Diagnóstico gratuito
                <Seta />
              </span>
            </a>
          </li>
        )}
      </ul>

      <dialog
        ref={janela}
        aria-label={o && `${o.nome}. ${o.projeto}`}
        onClose={() => setO(undefined)}
        onClick={(e) =>
          !(e.target as HTMLElement).closest("img, button, .cine") &&
          e.currentTarget.close()
        }
        className={`janela ${o?.pecas ? "janela-mesa" : ""}`}
      >
        {o?.pecas ? (
          <ul className="mesa">
            {o.pecas.map(([src, alt, w, h]) => (
              <li key={src}>
                <img
                  src={`/trabalhos/${src}.webp`}
                  alt={alt}
                  width={w}
                  height={h}
                />
              </li>
            ))}
          </ul>
        ) : (
          <div className="cine" data-alto={o?.alto}>
            {o?.yt && (
              <iframe
                title={`${o.nome}. ${o.projeto}`}
                src={`https://www.youtube-nocookie.com/embed/${o.yt}?autoplay=1&rel=0&playsinline=1`}
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            )}
            {o?.src && <video src={o.src} controls autoPlay playsInline />}
          </div>
        )}
        <form method="dialog">
          <button className="btn btn-claro">
            <Close />
            Fechar
          </button>
        </form>
      </dialog>
    </>
  );
}
