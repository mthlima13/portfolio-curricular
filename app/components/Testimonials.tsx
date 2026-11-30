"use client";

import { useInView } from "../hooks/useInView";

/**
 * Depoimentos de clientes reais.
 * Enquanto a lista estiver vazia, a seção não é renderizada.
 * Ao receber um depoimento (com autorização do cliente), adicione aqui:
 *
 * {
 *   name: "Nome do cliente",
 *   role: "Dono da Barbearia X",
 *   quote: "O site ficou pronto rápido e...",
 * }
 */
const testimonials: { name: string; role: string; quote: string }[] = [];

export default function Testimonials() {
  const { ref, inView } = useInView<HTMLElement>();

  if (testimonials.length === 0) return null;

  return (
    <section id="depoimentos" ref={ref} className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="gradient-text">O que dizem</span>
        </h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <figure
              key={item.name}
              className={`bg-neutral-50 border border-(--border) rounded-2xl p-6 transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <blockquote className="text-(--text-muted) mb-5">
                “{item.quote}”
              </blockquote>
              <figcaption>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-(--text-muted)">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
