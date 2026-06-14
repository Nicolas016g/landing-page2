"use client";

import { Check, X } from "lucide-react";
import { ScrollReveal } from "../ui/ScrollReveal";

const features = [
  "Automação Total",
  "IA Generativa",
  "Treinamento Personalizado",
  "API Completa",
  "Suporte 24/7",
  "Analytics Avançado",
];

export function Comparison() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-6">
        <ScrollReveal className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm text-purple-400">
            Comparativo
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            NeuroMind vs <span className="text-muted">Concorrentes</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Veja por que empresas estão migrando para a NeuroMind AI.
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="overflow-hidden rounded-2xl glass-strong">
            <div className="grid grid-cols-3 border-b border-white/10 bg-white/5 p-4 text-sm font-semibold">
              <div>Recursos</div>
              <div className="text-center gradient-text">NeuroMind AI</div>
              <div className="text-center text-muted">Concorrentes</div>
            </div>

            {features.map((feature, i) => (
              <div
                key={feature}
                className={`grid grid-cols-3 items-center p-4 text-sm ${
                  i % 2 === 0 ? "bg-white/[0.02]" : ""
                }`}
              >
                <div className="font-medium">{feature}</div>
                <div className="flex justify-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500/20">
                    <Check className="h-4 w-4 text-green-400" />
                  </div>
                </div>
                <div className="flex justify-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500/10">
                    <X className="h-4 w-4 text-red-400/60" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
