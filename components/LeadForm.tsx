"use client";
import { useEffect, useRef, useState } from "react";
import { confete } from "./confete";
import { Mark, Seta, Warn } from "./icons";

// errors read as a dark plate with an icon, never as another label
const error =
  "flex items-center gap-2 rounded-lg bg-ink px-3 py-2 font-medium text-white";

// TODO: número real (DDI + DDD + número, só dígitos). Vazio, o WhatsApp abre com a mensagem
// pronta e a pessoa escolhe o contato: melhor do que mandar o pedido para um desconhecido.
const WHATSAPP = "";

const field = "campo-form";

const selects = [
  [
    "area",
    "Você atua com",
    ["Saúde e bem-estar", "Direito", "Criação de conteúdo", "Outra área"],
  ],
  [
    "servico",
    "Você precisa de",
    [
      "Edição de vídeos",
      "Motion e animação",
      "Design gráfico",
      "Gravação e edição",
      "Ainda não sei",
    ],
  ],
] as const;

// "5548999999999" -> "(48) 99999-9999", for people on a computer without WhatsApp
const phone = WHATSAPP.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");

const messages: Record<string, string> = {
  nome: "Escreva seu nome para a gente saber com quem fala.",
  area: "Escolha a área em que você atua.",
  servico: "Escolha uma opção. Na dúvida, marque “Ainda não sei”.",
};

// what the receipt prints for each field, latest question on top (it comes out of the slot last)
const linhas = [
  ["servico", "Precisa de"],
  ["area", "Atua com"],
  ["instagram", "Perfil"],
  ["nome", "Nome"],
] as const;

// accept "@perfil", "perfil" or a pasted profile link
const perfil = (v = "") => {
  const ig = v
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?instagram\.com\//i, "")
    .replace(/^@+/, "")
    .replace(/[/?#].*$/, "");
  return ig && `@${ig}`;
};

// what happens after sending, printed on the receipt
const proximos = [
  ["No mesmo dia útil", "Resposta no seu WhatsApp"],
  ["Em até 3 dias úteis", "Análise do perfil e 3 roteiros"],
  ["Até 7 dias após o material", "Primeiros vídeos editados"],
] as const;

// The form is a receipt printer: every answer prints a line, and sending tears the paper off
export default function LeadForm() {
  const form = useRef<HTMLFormElement>(null);
  const papel = useRef<HTMLDivElement>(null);
  const [ligada, setLigada] = useState(false);
  const [dados, setDados] = useState<Record<string, string>>({});
  const faltam = ["nome", "area", "servico"].filter(
    (k) => !dados[k]?.trim(),
  ).length;
  const nome = dados.nome?.trim().split(/\s+/)[0];
  const ola = nome ? `Olá, ${nome}` : "Olá!";
  const [link, setLink] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    // back from WhatsApp (bfcache): re-enable the form
    const reset = (e: PageTransitionEvent) => e.persisted && setLink(null);
    addEventListener("pageshow", reset);
    return () => removeEventListener("pageshow", reset);
  }, []);

  // starts printing when the machine is on screen
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setLigada(true),
      { threshold: 0.15 },
    );
    io.observe(papel.current!.parentElement!);
    return () => io.disconnect();
  }, []);

  // with a mouse the paper can be pulled off, which sends the form
  function puxar(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || link) return;
    const el = papel.current!;
    const y0 = e.clientY;
    let d = 0;
    el.setPointerCapture(e.pointerId);
    el.style.transition = "none";
    const move = (m: PointerEvent) => {
      d = Math.min(56, Math.max(0, (m.clientY - y0) * 0.6));
      el.style.translate = `0 ${d}px`;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener(
      "lostpointercapture",
      () => {
        el.removeEventListener("pointermove", move);
        el.style.transition = el.style.translate = "";
        if (d > 40) form.current!.requestSubmit();
      },
      { once: true },
    );
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // our own messages next to each field instead of the browser's bubbles
    const invalid = [...e.currentTarget.elements].filter(
      (el): el is HTMLInputElement | HTMLSelectElement =>
        "validity" in el && !(el as HTMLInputElement).validity.valid,
    );
    if (invalid.length) {
      setErrors(
        Object.fromEntries(invalid.map((el) => [el.name, messages[el.name]])),
      );
      // centre it: a plain focus() can tuck the label under the fixed header
      invalid[0].focus({ preventScroll: true });
      invalid[0].scrollIntoView({ block: "center" });
      return;
    }
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<
      string,
      string
    >;
    const ig = perfil(d.instagram);
    const msg = [
      "Olá! Quero meu diagnóstico gratuito + 3 roteiros.",
      `Nome: ${d.nome.trim()}`,
      ...(ig ? [`Instagram: ${ig}`] : []),
      `Área: ${d.area}`,
      `Preciso de: ${d.servico}`,
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    setLink(url);
    // same tab: new-tab popups are blocked in Instagram's in-app browser
    const abre = () => (window.location.href = url);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return abre();
    confete();
    // time to enjoy it. Under a second on phones, so the browser still counts the tap when it
    // hands over to the WhatsApp app
    setTimeout(abre, matchMedia("(pointer: coarse)").matches ? 900 : 1900);
  }

  return (
    <>
      <div className="contato-form">
        <form
          ref={form}
          noValidate
          onSubmit={submit}
          onChange={(e) => {
            setDados(
              Object.fromEntries(new FormData(e.currentTarget)) as Record<
                string,
                string
              >,
            );
            // a field's error clears as soon as it is edited
            const { name } = e.target as unknown as HTMLInputElement;
            if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
          }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          <label className="grid gap-2 text-[0.9375rem] font-medium sm:col-span-2">
            Seu nome
            <input
              name="nome"
              required
              maxLength={80}
              pattern=".*\S.*"
              autoComplete="name"
              spellCheck={false}
              aria-invalid={!!errors.nome}
              aria-describedby={errors.nome ? "erro-nome" : undefined}
              className={field}
            />
            {errors.nome && (
              <span id="erro-nome" className={error}>
                <Warn />
                {errors.nome}
              </span>
            )}
          </label>
          {/* the diagnosis is of their profile: asking for it saves a round trip on WhatsApp */}
          <label className="grid gap-2 text-[0.9375rem] font-medium sm:col-span-2">
            @ do Instagram (opcional)
            <input
              name="instagram"
              maxLength={40}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="@seuperfil"
              className={field}
            />
          </label>
          {selects.map(([name, label, options]) => (
            <label
              key={name}
              className="grid content-start gap-2 text-[0.9375rem] font-medium"
            >
              {label}
              <select
                name={name}
                required
                defaultValue=""
                aria-invalid={!!errors[name]}
                aria-describedby={errors[name] ? `erro-${name}` : undefined}
                className={field}
              >
                <option value="" disabled>
                  Selecione
                </option>
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
              {errors[name] && (
                <span id={`erro-${name}`} className={error}>
                  <Warn />
                  {errors[name]}
                </span>
              )}
            </label>
          ))}
          <button
            disabled={!!link}
            className="btn btn-tinta mt-2 sm:col-span-2 disabled:opacity-70"
          >
            {link ? "Abrindo WhatsApp…" : "Quero meu diagnóstico gratuito"}
            <Seta />
          </button>
          <p
            role="status"
            className="text-[0.9375rem] text-pretty text-ink/75 sm:col-span-2"
          >
            {link ? (
              <>
                Agora é só tocar em enviar na conversa. Não abriu sozinho?{" "}
                <a
                  href={link}
                  className="font-medium underline underline-offset-4"
                >
                  Abrir o WhatsApp
                </a>
                {WHATSAPP &&
                  `. Sem WhatsApp neste computador? Chame no ${phone} pelo celular`}
                .
              </>
            ) : (
              "Abre o WhatsApp com sua mensagem pronta. Resposta no mesmo dia útil, gratuito e sem compromisso."
            )}
          </p>
        </form>
      </div>

      {/* the printer: the paper comes out next to what is being typed. It only repeats the
          answers and the offer, hence hidden from assistive tech */}
      <div aria-hidden className="impressora" data-ligada={ligada}>
        <div className="impressora-corpo">
          <div className="impressora-visor">
            <span className="impressora-ola">{ola}</span>
            <span className="flex items-center gap-2.5 text-sm">
              {faltam
                ? `Falta${faltam > 1 ? "m" : ""} ${faltam} ${faltam > 1 ? "respostas" : "resposta"}`
                : "Pronto para enviar"}
              <span className="impressora-led" data-pronto={!faltam} />
            </span>
          </div>
          <span className="impressora-marca">
            <Mark />
          </span>
          <span className="impressora-boca" />
        </div>
        <div className="cupom" data-ligada={ligada} data-solto={!!link}>
          <div ref={papel} onPointerDown={puxar} className="cupom-papel">
            <p className="cupom-titulo">Seus próximos passos</p>
            {linhas.map(([k, rotulo]) => {
              const v = k === "instagram" ? perfil(dados[k]) : dados[k]?.trim();
              return (
                <div key={k} className="cupom-linha" data-tem={!!v}>
                  <div>
                    <span>{rotulo}</span>
                    <b>{v}</b>
                  </div>
                </div>
              );
            })}
            <hr />
            <ol className="cupom-passos">
              {proximos.map(([quando, oque]) => (
                <li key={quando}>
                  <b>{quando}</b>
                  {oque}
                </li>
              ))}
            </ol>
            <hr />
            <div className="flex items-center justify-center gap-3">
              <span className="w-9">
                <Mark />
              </span>
              <span className="text-left text-xs leading-snug">
                Handle
                <br />
                Florianópolis/SC
              </span>
            </div>
            <p className="puxe text-xs">Puxe o papel para enviar</p>
          </div>
        </div>
      </div>
    </>
  );
}
