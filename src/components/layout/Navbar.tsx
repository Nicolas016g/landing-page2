"use client";

import { motion } from "framer-motion";
import { Brain, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { MagneticButton } from "../ui/MagneticButton";

const links = [
  { label: "Produto", href: "#beneficios" },
  { label: "Demonstração", href: "#demo" },
  { label: "Preços", href: "#precos" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-strong py-3" : "py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2" data-cursor-hover>
          <div className="relative">
            <div className="absolute inset-0 rounded-lg bg-blue-500/30 blur-md" />
            <Brain className="relative h-8 w-8 text-blue-400" />
          </div>
          <span className="text-xl font-bold">
            Neuro<span className="gradient-text">Mind</span> AI
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-white"
              data-cursor-hover
            >
              {link.label}
            </a>
          ))}
          <MagneticButton
            className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white glow-blue"
            onClick={() => document.getElementById("precos")?.scrollIntoView({ behavior: "smooth" })}
          >
            Começar Agora
          </MagneticButton>
        </div>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong mx-4 mt-2 rounded-2xl p-6 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block py-3 text-muted hover:text-white"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            className="mt-4 w-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600 py-3 font-semibold"
            onClick={() => {
              setMobileOpen(false);
              document.getElementById("precos")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Começar Agora
          </button>
        </motion.div>
      )}
    </motion.header>
  );
}
