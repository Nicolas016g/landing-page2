"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";
import { ScrollReveal } from "../ui/ScrollReveal";

export function FinalCTA() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-6">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20" />
            <div className="absolute inset-0 mesh-gradient" />

            <div className="relative glass-strong p-12 text-center md:p-20">
              <Sparkles className="mx-auto mb-6 h-8 w-8 text-yellow-400" />

              <h2 className="text-3xl font-bold md:text-5xl lg:text-6xl">
                Pronto para revolucionar{" "}
                <span className="gradient-text">sua empresa?</span>
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
                Junte-se a mais de 2.400 empresas que já transformaram seus
                resultados com a NeuroMind AI. Teste gratuito por 14 dias —
                sem cartão de crédito.
                <span className="block mt-2 text-yellow-400 text-sm">
                  ⚡ Apenas 47 vagas restantes neste mês
                </span>
              </p>

              <MagneticButton
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 px-12 py-5 text-lg font-bold glow-blue"
                onClick={() => document.getElementById("precos")?.scrollIntoView({ behavior: "smooth" })}
              >
                Teste Gratuitamente
                <ArrowRight className="h-6 w-6" />
              </MagneticButton>

              <p className="mt-6 text-xs text-muted">
                Sem compromisso • Cancele quando quiser • Suporte em português 24/7
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
