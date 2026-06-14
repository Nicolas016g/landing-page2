"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { ScrollReveal } from "../ui/ScrollReveal";

const testimonials = [
  {
    name: "Roberto Almeida",
    role: "CEO, TechVentures",
    avatar: "RA",
    text: "A NeuroMind AI transformou completamente nossa operação. Reduzimos custos em 65% e a produtividade da equipe triplicou em apenas 3 meses.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    name: "Camila Ferreira",
    role: "CTO, DataScale",
    avatar: "CF",
    text: "Implementamos em 36 horas. A precisão da IA é impressionante — 98% de acerto nas respostas automatizadas. Melhor investimento que já fizemos.",
    color: "from-purple-500 to-pink-500",
  },
  {
    name: "Fernando Costa",
    role: "Diretor, OmniRetail",
    avatar: "FC",
    text: "Nosso atendimento ao cliente agora funciona 24/7 com qualidade superior. A NeuroMind pagou o investimento no primeiro mês.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    name: "Patricia Mendes",
    role: "VP Operações, CloudFirst",
    avatar: "PM",
    text: "Testamos 5 plataformas de IA antes da NeuroMind. Nenhuma se compara em velocidade, precisão e facilidade de integração.",
    color: "from-blue-500 to-purple-500",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24">
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      <div className="relative mx-auto max-w-4xl px-6">
        <ScrollReveal className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm text-yellow-400">
            Depoimentos
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            O que nossos <span className="gradient-text">clientes dizem</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl glass-strong p-8 md:p-12 glow-purple"
              >
                <Quote className="mb-4 h-8 w-8 text-purple-400/50" />
                <p className="mb-8 text-lg leading-relaxed md:text-xl">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${testimonials[current].color} text-lg font-bold`}>
                    {testimonials[current].avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonials[current].name}</p>
                    <p className="text-sm text-muted">{testimonials[current].role}</p>
                    <div className="mt-1 flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all ${
                  i === current ? "w-8 bg-blue-500" : "w-2 bg-white/20"
                }`}
                aria-label={`Depoimento ${i + 1}`}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
