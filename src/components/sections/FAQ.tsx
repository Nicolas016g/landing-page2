"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { ScrollReveal } from "../ui/ScrollReveal";

const faqs = [
  {
    q: "Quanto tempo leva para implementar a NeuroMind AI?",
    a: "A implementação padrão leva menos de 48 horas. Nossa equipe cuida de toda a configuração, integração e treinamento. Para planos Enterprise, oferecemos implementação white-glove personalizada.",
  },
  {
    q: "A NeuroMind AI é segura para dados sensíveis?",
    a: "Absolutamente. Utilizamos criptografia AES-256, somos certificados SOC 2 Type II, e totalmente compatíveis com LGPD e GDPR. Seus dados nunca são usados para treinar modelos de outros clientes.",
  },
  {
    q: "Posso testar antes de contratar?",
    a: "Sim! Oferecemos 14 dias de teste gratuito com acesso completo ao plano Professional. Sem cartão de crédito, sem compromisso. Cancele a qualquer momento.",
  },
  {
    q: "Como a NeuroMind se compara ao ChatGPT e outras IAs?",
    a: "Enquanto ferramentas genéricas oferecem chat básico, a NeuroMind AI é uma plataforma completa de automação empresarial com modelos treinados para seu setor, API robusta, analytics avançado e suporte dedicado 24/7.",
  },
  {
    q: "Qual o ROI médio dos clientes?",
    a: "Nossos clientes reportam ROI médio de 340% nos primeiros 6 meses, com redução de 70% nos custos operacionais e aumento de 500% na produtividade das equipes.",
  },
  {
    q: "Vocês oferecem suporte em português?",
    a: "Sim! Temos equipe de suporte 100% em português, disponível 24/7 via chat, email e telefone. Planos Professional e Enterprise incluem suporte prioritário com SLA garantido.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24">
      <div className="mx-auto max-w-3xl px-6">
        <ScrollReveal className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm text-blue-400">
            FAQ
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            Perguntas <span className="gradient-text">frequentes</span>
          </h2>
        </ScrollReveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.05}>
              <div className="overflow-hidden rounded-xl glass">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex w-full items-center justify-between p-5 text-left"
                  data-cursor-hover
                >
                  <span className="pr-4 font-medium">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="h-5 w-5 shrink-0 text-muted" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="border-t border-white/5 px-5 pb-5 pt-3 text-sm leading-relaxed text-muted">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
