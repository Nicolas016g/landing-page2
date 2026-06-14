"use client";

import { Check, Crown, Sparkles } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";
import { ScrollReveal } from "../ui/ScrollReveal";

const plans = [
  {
    name: "Starter",
    price: "297",
    description: "Ideal para pequenas empresas começando com IA.",
    features: [
      "Até 10.000 requisições/mês",
      "1 modelo de IA",
      "Suporte por email",
      "Dashboard básico",
      "API REST",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "897",
    description: "A escolha dos líderes de mercado. Máximo ROI.",
    features: [
      "Requisições ilimitadas",
      "Todos os modelos de IA",
      "Suporte prioritário 24/7",
      "Analytics avançado",
      "API completa + Webhooks",
      "Treinamento personalizado",
      "Integrações premium",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    description: "Solução customizada para grandes corporações.",
    features: [
      "Infraestrutura dedicada",
      "Modelos proprietários",
      "Gerente de conta dedicado",
      "SLA 99.99%",
      "On-premise disponível",
      "Compliance avançado",
    ],
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="precos" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm text-green-400">
            Planos e Preços
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            Invista no <span className="gradient-text">futuro</span> da sua empresa
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            Escolha o plano ideal. Todos incluem 14 dias de teste gratuito.
            <span className="text-yellow-400"> Oferta por tempo limitado.</span>
          </p>
        </ScrollReveal>

        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 0.1}>
              <div
                className={`relative flex h-full flex-col rounded-2xl p-8 transition-all ${
                  plan.highlighted
                    ? "glass-strong glow-purple scale-105 border border-purple-500/30"
                    : "glass hover:border-white/20"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-1 text-xs font-semibold">
                    <Crown className="h-3 w-3" />
                    Mais Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="mt-2 text-sm text-muted">{plan.description}</p>
                </div>

                <div className="mb-8">
                  {plan.price === "Sob consulta" ? (
                    <p className="text-3xl font-bold">Sob consulta</p>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm text-muted">R$</span>
                      <span className="text-5xl font-bold">{plan.price}</span>
                      <span className="text-muted">/mês</span>
                    </div>
                  )}
                </div>

                <ul className="mb-8 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <MagneticButton
                  className={`flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-semibold ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-blue-600 to-purple-600 glow-blue"
                      : "glass hover:bg-white/10"
                  }`}
                >
                  {plan.highlighted && <Sparkles className="h-4 w-4" />}
                  Começar Agora
                </MagneticButton>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
