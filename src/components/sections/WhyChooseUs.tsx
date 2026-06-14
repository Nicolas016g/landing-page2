"use client";

import { Brain, Shield, Rocket } from "lucide-react";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { ScrollReveal } from "../ui/ScrollReveal";

const features = [
  {
    icon: Rocket,
    title: "Implementação Ultrarrápida",
    description: "Enquanto concorrentes levam meses, a NeuroMind AI está operacional em menos de 48 horas. Nossa infraestrutura cloud-native garante deploy instantâneo.",
    stat: { value: 500, suffix: "%", label: "Aumento de produtividade" },
    align: "left",
  },
  {
    icon: Brain,
    title: "IA de Última Geração",
    description: "Modelos neurais proprietários treinados com bilhões de parâmetros. Precisão incomparável que supera qualquer solução do mercado.",
    stat: { value: 98, suffix: "%", label: "Precisão das respostas" },
    align: "right",
  },
  {
    icon: Shield,
    title: "Segurança Enterprise",
    description: "Criptografia de ponta a ponta, compliance LGPD/GDPR e infraestrutura certificada SOC 2. Seus dados protegidos com padrão militar.",
    stat: { value: 10, suffix: "M+", label: "Processos automatizados" },
    align: "left",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal className="mb-20 text-center">
          <span className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm text-cyan-400">
            Vantagem Competitiva
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            Por que nos <span className="gradient-text">escolher?</span>
          </h2>
        </ScrollReveal>

        <div className="space-y-24">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.15}>
              <div className={`flex flex-col items-center gap-12 lg:flex-row ${
                feature.align === "right" ? "lg:flex-row-reverse" : ""
              }`}>
                <div className="flex-1">
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3">
                    <feature.icon className="h-8 w-8 text-blue-400" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold md:text-3xl">{feature.title}</h3>
                  <p className="text-muted leading-relaxed">{feature.description}</p>
                </div>

                <div className="relative flex-1">
                  <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-xl" />
                  <div className="relative flex aspect-square max-w-md items-center justify-center rounded-2xl glass-strong mx-auto">
                    <div className="text-center">
                      <p className="text-5xl font-bold gradient-text md:text-6xl">
                        +<AnimatedCounter end={feature.stat.value} suffix={feature.stat.suffix} />
                      </p>
                      <p className="mt-2 text-muted">{feature.stat.label}</p>
                    </div>
                    <div className="absolute inset-0 rounded-2xl border border-white/5" />
                    {[...Array(3)].map((_, j) => (
                      <div
                        key={j}
                        className="absolute rounded-full border border-blue-500/10"
                        style={{
                          inset: `${(j + 1) * 15}%`,
                          animation: `pulse-glow ${2 + j}s ease-in-out infinite`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
