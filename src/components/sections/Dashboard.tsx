"use client";

import { motion } from "framer-motion";
import { Activity, Cpu, Database, Globe } from "lucide-react";
import { useEffect, useState } from "react";
import { ScrollReveal } from "../ui/ScrollReveal";

function LiveMetric({ label, initial, unit }: { label: string; initial: number; unit: string }) {
  const [value, setValue] = useState(initial);

  useEffect(() => {
    const interval = setInterval(() => {
      setValue((v) => v + Math.floor(Math.random() * 5) - 2);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-xl bg-white/5 p-4">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums">
        {value.toLocaleString("pt-BR")}{unit}
      </p>
    </div>
  );
}

const bars = [
  { label: "Automação", value: 94, color: "from-blue-500 to-cyan-500" },
  { label: "Precisão IA", value: 98, color: "from-purple-500 to-pink-500" },
  { label: "Satisfação", value: 97, color: "from-cyan-500 to-blue-500" },
  { label: "Uptime", value: 99, color: "from-blue-500 to-purple-500" },
];

export function Dashboard() {
  const [chartData, setChartData] = useState([40, 55, 45, 70, 60, 85, 75, 90, 80, 95]);

  useEffect(() => {
    const interval = setInterval(() => {
      setChartData((prev) =>
        prev.map((v) => Math.max(20, Math.min(100, v + Math.floor(Math.random() * 10) - 5)))
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-24">
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6">
        <ScrollReveal className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm text-blue-400">
            Painel em Tempo Real
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            Controle total com{" "}
            <span className="gradient-text">analytics avançado</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal>
          <div className="overflow-hidden rounded-2xl glass-strong glow-blue">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-green-400" />
                <span className="text-sm font-medium">NeuroMind Command Center</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-green-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                Ao vivo
              </div>
            </div>

            <div className="grid gap-6 p-6 md:grid-cols-4">
              <LiveMetric label="Requisições/seg" initial={12847} unit="" />
              <LiveMetric label="Tokens processados" initial={2840000} unit="" />
              <LiveMetric label="Latência média" initial={42} unit="ms" />
              <LiveMetric label="Economia gerada" initial={847} unit="K" />
            </div>

            <div className="grid gap-6 px-6 pb-6 md:grid-cols-2">
              <div className="rounded-xl bg-white/5 p-6">
                <h4 className="mb-4 flex items-center gap-2 text-sm font-medium">
                  <Cpu className="h-4 w-4 text-blue-400" />
                  Performance Neural
                </h4>
                <div className="flex h-40 items-end gap-2">
                  {chartData.map((h, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.8 }}
                      className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-purple-500 opacity-80"
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-white/5 p-6">
                <h4 className="mb-4 flex items-center gap-2 text-sm font-medium">
                  <Database className="h-4 w-4 text-purple-400" />
                  Indicadores de Qualidade
                </h4>
                <div className="space-y-4">
                  {bars.map((bar) => (
                    <div key={bar.label}>
                      <div className="mb-1 flex justify-between text-xs">
                        <span className="text-muted">{bar.label}</span>
                        <span className="font-medium">{bar.value}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${bar.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: 0.2 }}
                          className={`h-full rounded-full bg-gradient-to-r ${bar.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-8 border-t border-white/10 py-4 text-xs text-muted">
              <span className="flex items-center gap-1">
                <Globe className="h-3 w-3" /> 47 países
              </span>
              <span>•</span>
              <span>2.4K+ empresas ativas</span>
              <span>•</span>
              <span>99.99% SLA garantido</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
