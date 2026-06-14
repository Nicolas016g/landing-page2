"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Zap } from "lucide-react";
import { useRef } from "react";
import { MagneticButton } from "../ui/MagneticButton";

const floatingStats = [
  { icon: TrendingUp, value: "+500%", label: "Produtividade", delay: 0 },
  { icon: Users, value: "2.4K+", label: "Empresas ativas", delay: 0.2 },
  { icon: Zap, value: "99.9%", label: "Uptime", delay: 0.4 },
];

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden pt-32 pb-20">
      <div className="mesh-gradient absolute inset-0" />

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm"
        >
          <Sparkles className="h-4 w-4 text-blue-400" />
          <span className="text-muted">
            Usado por <span className="text-white font-medium">2.400+ empresas</span> em 47 países
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl"
        >
          Transforme sua empresa com a{" "}
          <span className="gradient-text text-glow">IA mais avançada</span> do planeta.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 max-w-2xl text-lg text-muted md:text-xl"
        >
          Automatize processos, reduza custos em até 70% e multiplique sua produtividade
          com a plataforma de IA escolhida pelas maiores corporações do mundo.
          <span className="text-white"> Vagas limitadas para novos clientes.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <MagneticButton
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 text-base font-semibold glow-blue"
            onClick={() => document.getElementById("precos")?.scrollIntoView({ behavior: "smooth" })}
          >
            Começar Agora
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton
            className="flex items-center gap-2 rounded-full glass px-8 py-4 text-base font-semibold transition-colors hover:bg-white/10"
            onClick={() => document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" })}
          >
            <Play className="h-5 w-5 text-blue-400" />
            Assistir Demonstração
          </MagneticButton>
        </motion.div>

        {/* 3D Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 15 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="relative mt-16 perspective-[1200px]"
        >
          <div className="relative mx-auto max-w-4xl transform-gpu [transform:rotateX(8deg)_rotateY(-2deg)]">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl glass-strong glow-blue">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="ml-2 text-xs text-muted">NeuroMind Dashboard — Neural Analytics v4.2</span>
              </div>
              <div className="grid grid-cols-3 gap-4 p-6">
                {[
                  { label: "Processos Ativos", value: "12,847", change: "+23%" },
                  { label: "Economia Mensal", value: "R$ 284K", change: "+18%" },
                  { label: "Precisão IA", value: "98.7%", change: "+2.1%" },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-xl bg-white/5 p-4">
                    <p className="text-xs text-muted">{metric.label}</p>
                    <p className="mt-1 text-2xl font-bold">{metric.value}</p>
                    <p className="mt-1 text-xs text-green-400">{metric.change}</p>
                  </div>
                ))}
              </div>
              <div className="mx-6 mb-6 h-32 rounded-xl bg-gradient-to-t from-blue-500/10 to-transparent">
                <svg viewBox="0 0 400 100" className="h-full w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,80 Q50,60 100,50 T200,30 T300,40 T400,10 L400,100 L0,100 Z"
                    fill="url(#chartGrad)"
                  />
                  <path
                    d="M0,80 Q50,60 100,50 T200,30 T300,40 T400,10"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </div>

          {floatingStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + stat.delay }}
              className={`absolute animate-float rounded-xl glass-strong px-4 py-3 glow-purple ${
                i === 0 ? "-left-4 top-1/4 md:-left-12" :
                i === 1 ? "-right-4 top-1/3 md:-right-8" :
                "bottom-8 left-1/4 md:left-8"
              }`}
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              <div className="flex items-center gap-2">
                <stat.icon className="h-4 w-4 text-purple-400" />
                <div>
                  <p className="text-lg font-bold">{stat.value}</p>
                  <p className="text-xs text-muted">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
