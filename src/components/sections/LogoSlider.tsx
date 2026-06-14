"use client";

import { ScrollReveal } from "../ui/ScrollReveal";

const companies = [
  "NexaCorp", "QuantumTech", "VertexAI", "HyperScale",
  "DataForge", "CloudNova", "SynapseX", "OmniLogic",
  "NexaCorp", "QuantumTech", "VertexAI", "HyperScale",
  "DataForge", "CloudNova", "SynapseX", "OmniLogic",
];

export function LogoSlider() {
  return (
    <section className="relative border-y border-white/5 py-16">
      <ScrollReveal className="mb-8 text-center">
        <p className="text-sm uppercase tracking-widest text-muted">
          Confiado pelas maiores empresas do mundo
        </p>
      </ScrollReveal>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 z-10 h-full w-32 bg-gradient-to-r from-[#050816] to-transparent" />
        <div className="absolute right-0 top-0 z-10 h-full w-32 bg-gradient-to-l from-[#050816] to-transparent" />

        <div className="flex animate-marquee whitespace-nowrap">
          {companies.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="mx-12 flex items-center gap-2 text-2xl font-bold text-white/20 transition-colors hover:text-white/40"
            >
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-500/20 to-purple-500/20" />
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
