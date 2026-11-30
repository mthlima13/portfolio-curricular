"use client";

import { track } from "@vercel/analytics";
import { useInView } from "../hooks/useInView";

const WHATSAPP_NUMBER = "5531984009901";
const DEFAULT_MESSAGE = "Olá! Vi seu portfólio e tenho interesse em um site.";

const steps = [
  {
    icon: "💬",
    title: "Conversa",
    text: "Você me conta sua ideia, seu negócio e o que precisa. Sem compromisso.",
  },
  {
    icon: "📝",
    title: "Proposta",
    text: "Envio o escopo, o prazo e o valor combinado — tudo transparente.",
  },
  {
    icon: "🚀",
    title: "No ar",
    text: "Desenvolvo, você acompanha e aprova. Site publicado e funcionando.",
  },
];

export default function SiteCreation() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section id="sites" ref={ref} className="py-20 px-4 bg-neutral-50">
      <div className="max-w-4xl mx-auto">
        <div
          className={`bg-linear-to-br from-(--primary)/10 to-(--secondary)/10 p-8 md:p-12 rounded-2xl border border-(--border) card-hover transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center">
            <div className="text-6xl mb-6" aria-hidden="true">🌐</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Crio Sites</span>
            </h2>
            <p className="text-lg text-(--text-muted) mb-10 max-w-2xl mx-auto">
              Quer colocar sua ideia, seu negócio ou seu trabalho na internet? Eu crio sites
              modernos, rápidos e responsivos, do design ao ar no ar — você não precisa entender
              de tecnologia, eu cuido de tudo.
            </p>

            {/* Benefícios */}
            <div className="grid gap-4 sm:grid-cols-2 mb-10 text-left">
              {[
                {
                  icon: "📱",
                  title: "100% responsivo",
                  text: "Perfeito no celular, tablet e computador — onde quer que seus clientes estejam.",
                },
                {
                  icon: "⚡",
                  title: "Rápido e moderno",
                  text: "Sites que carregam rápido e passam credibilidade na primeira visita.",
                },
                {
                  icon: "💰",
                  title: "Preço acessível",
                  text: "Valores que cabem no orçamento de autônomo, pequeno negócio ou projeto pessoal.",
                },
                {
                  icon: "🤝",
                  title: "Acompanhamento direto",
                  text: "Falo com você do início ao fim: nada de intermediários ou burocracia.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 bg-white border border-(--border) rounded-xl p-5"
                >
                  <span className="text-3xl shrink-0" aria-hidden="true">{item.icon}</span>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-(--text-muted)">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tipos de site */}
            <div className="flex flex-wrap justify-center gap-2 mb-10" aria-label="Tipos de site">
              {[
                "Landing pages",
                "Portfólios",
                "Sites institucionais",
                "Cardápios e agendamentos",
                "Páginas de apresentação pessoal",
              ].map((tipo) => (
                <span
                  key={tipo}
                  className="text-xs font-medium px-3 py-1.5 rounded-full border bg-white border-(--border) text-(--text-muted)"
                >
                  {tipo}
                </span>
              ))}
            </div>

            {/* Como funciona */}
            <div className="mb-10">
              <h3 className="text-xl md:text-2xl font-bold mb-6">Como funciona</h3>
              <div className="grid gap-4 sm:grid-cols-3 text-left">
                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="relative bg-white border border-(--border) rounded-xl p-5 pt-7"
                  >
                    <span
                      className="absolute -top-3 left-5 flex h-6 w-6 items-center justify-center rounded-full bg-(--primary) text-white text-xs font-bold"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                    <span className="text-2xl block mb-2" aria-hidden="true">{step.icon}</span>
                    <h4 className="font-semibold mb-1">{step.title}</h4>
                    <p className="text-sm text-(--text-muted)">{step.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-(--text-muted) mb-8 max-w-2xl mx-auto">
              Me chame no WhatsApp, conte sua ideia e receba uma proposta sem compromisso —
              a conversa é gratuita. 🙂
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { source: "site_creation" })}
              className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 text-white rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 card-hover"
              aria-label="Chamar no WhatsApp para criar um site"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chame-me no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
