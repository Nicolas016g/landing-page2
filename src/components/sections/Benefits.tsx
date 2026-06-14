"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Clock,
  DollarSign,
  Headphones,
  Layers,
  Zap,
} from "lucide-react";
import { ScrollReveal } from "../ui/ScrollReveal";

const benefits = [
  {
    icon: Zap,
    title: "Automação Inteligente",
    description: "Automatize tarefas repetitivas com IA que aprende e evolui com seu negócio.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Clock,
    title: "Economia de Tempo",
    description: "Reduza em até 80% o tempo gasto em processos manuais e operacionais.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: DollarSign,
    title: "Redução de Custos",
    description: "Corte despesas operacionais drasticamente com automação inteligente 24/7.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Layers,
    title: "Escalabilidade",
    description: "Cresça sem limites. Nossa infraestrutura escala junto com sua demanda.",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    icon: Headphones,
    title: "Atendimento 24/7",
    description: "IA que nunca dorme. Atenda clientes a qualquer hora, em qualquer idioma.",
    gradient: "from-purple-500 to-cyan-500",
  },
  {
    icon: BarChart3,
    title: "Análise em Tempo Real",
    description: "Dashboards inteligentes com insights preditivos para decisões instantâneas.",
    gradient: "from-cyan-500 to-purple-500",
  },
];

export function Benefits() {
  return (
    <section id="beneficios" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <ScrollReveal className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm text-blue-400">
            Benefícios Exclusivos
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            Por que líderes escolhem a{" "}
            <span className="gradient-text">NeuroMind AI</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Tecnologia de ponta que entrega resultados mensuráveis desde o primeiro dia.
          </p>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => (
            <ScrollReveal key={benefit.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl glass p-8 transition-all hover:border-blue-500/30"
                data-cursor-hover
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100" />

                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className={`mb-6 inline-flex rounded-xl bg-gradient-to-br ${benefit.gradient} p-3`}
                >
                  <benefit.icon className="h-6 w-6 text-white" />
                </motion.div>

                <h3 className="mb-3 text-xl font-semibold">{benefit.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{benefit.description}</p>

                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500 group-hover:w-full" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
