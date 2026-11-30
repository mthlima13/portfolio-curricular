"use client";

import { useInView } from "../hooks/useInView";

const faqs = [
  {
    question: "Preciso entender de tecnologia para contratar?",
    answer:
      "Não. Você só precisa saber o que quer mostrar para os seus clientes. Eu cuido do design, do desenvolvimento e da publicação — e explico tudo em linguagem simples.",
  },
  {
    question: "Quanto tempo leva para o site ficar pronto?",
    answer:
      "Depende do tamanho do projeto. Uma página simples (landing page ou portfólio) costuma ficar pronta em poucos dias; sites com várias seções levam mais tempo. O prazo é combinado na proposta, antes de começar.",
  },
  {
    question: "O site funciona bem no celular?",
    answer:
      "Sim. Todos os sites são responsivos: se adaptam ao celular, tablet e computador. Hoje a maior parte dos acessos vem do celular, então isso é prioridade desde o início.",
  },
  {
    question: "Preciso já ter domínio e hospedagem?",
    answer:
      "Não é obrigatório. Se você ainda não tem, eu te oriento na escolha e cuido da configuração para o site ficar no ar com o endereço que você quiser.",
  },
  {
    question: "Você faz manutenção depois da entrega?",
    answer:
      "Sim. Podemos combinar ajustes e suporte após a publicação, como atualização de textos, fotos e pequenas melhorias — tudo definido na proposta.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "As condições são combinadas na proposta, com etapas claras: você sabe o que paga, quando paga e o que recebe em cada fase. Sem surpresas.",
  },
];

export default function Faq() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section id="faq" ref={ref} className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          <span className="gradient-text">Perguntas Frequentes</span>
        </h2>
        <p className="text-center text-lg text-(--text-muted) mb-12">
          Ainda em dúvida? Veja as respostas para as perguntas mais comuns.
        </p>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              className={`group bg-white border border-(--border) rounded-xl overflow-hidden transition-all duration-500 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
              style={{ transitionDelay: `${index * 0.07}s` }}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold hover:text-(--primary) transition-colors [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  className="shrink-0 text-(--primary) transition-transform duration-300 group-open:rotate-45 text-xl leading-none"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-(--text-muted)">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
