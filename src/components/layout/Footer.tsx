"use client";

import { motion } from "framer-motion";
import { Brain, Globe, Mail, MessageCircle, Share2 } from "lucide-react";

const productLinks = ["Recursos", "Integrações", "API", "Changelog"];
const resourceLinks = ["Documentação", "Tutoriais", "Blog", "Comunidade"];
const companyLinks = ["Sobre", "Carreiras", "Contato", "Imprensa"];

const socials = [
  { icon: Share2, href: "#", label: "Redes sociais" },
  { icon: Globe, href: "#", label: "Website" },
  { icon: MessageCircle, href: "#", label: "Chat" },
  { icon: Mail, href: "#", label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-[#030510] pt-20 pb-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <a href="#" className="mb-4 flex items-center gap-2">
              <Brain className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">
                Neuro<span className="gradient-text">Mind</span> AI
              </span>
            </a>
            <p className="mb-6 max-w-sm text-sm leading-relaxed text-muted">
              A plataforma de inteligência artificial mais avançada do mercado.
              Transforme sua empresa com tecnologia de ponta usada pelas maiores
              corporações do planeta.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="flex h-10 w-10 items-center justify-center rounded-lg glass transition-colors hover:border-blue-500/50 hover:text-blue-400"
                  data-cursor-hover
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Produto</h4>
            <ul className="space-y-3">
              {productLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Recursos</h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">Empresa</h4>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-muted transition-colors hover:text-white">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <p className="text-sm text-muted">
            © 2026 NeuroMind AI. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm text-muted">
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">Termos</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
