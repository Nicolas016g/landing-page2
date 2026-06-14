"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { useEffect, useState } from "react";
import { ScrollReveal } from "../ui/ScrollReveal";

const conversation = [
  { role: "user", text: "Preciso automatizar o atendimento ao cliente da minha empresa." },
  { role: "bot", text: "Perfeito! A NeuroMind AI pode implementar um sistema de atendimento inteligente 24/7 que resolve até 94% das solicitações automaticamente." },
  { role: "user", text: "Quanto tempo leva para implementar?" },
  { role: "bot", text: "Com nossa plataforma, a implementação leva menos de 48 horas. Nossa IA já vem pré-treinada com milhões de interações do seu setor." },
  { role: "user", text: "Impressionante! Qual o ROI esperado?" },
  { role: "bot", text: "Nossos clientes reportam ROI médio de 340% nos primeiros 6 meses, com redução de 70% nos custos operacionais. Posso agendar uma demonstração personalizada?" },
];

function Typewriter({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        onComplete?.();
      }
    }, 20);
    return () => clearInterval(interval);
  }, [text, onComplete]);

  return <>{displayed}<span className="animate-pulse">|</span></>;
}

export function AIDemo() {
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (visibleMessages >= conversation.length) {
      const reset = setTimeout(() => {
        setVisibleMessages(0);
        setTyping(false);
      }, 5000);
      return () => clearTimeout(reset);
    }

    const isBot = conversation[visibleMessages]?.role === "bot";
    const delay = isBot ? 800 : 1500;

    const timer = setTimeout(() => {
      if (isBot) setTyping(true);
      else {
        setVisibleMessages((v) => v + 1);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [visibleMessages, typing]);

  const handleTypeComplete = () => {
    setTyping(false);
    setVisibleMessages((v) => v + 1);
  };

  return (
    <section id="demo" className="relative py-24">
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6">
        <ScrollReveal className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full glass px-4 py-1.5 text-sm text-purple-400">
            Demonstração ao Vivo
          </span>
          <h2 className="text-3xl font-bold md:text-5xl">
            Veja a <span className="gradient-text">IA em ação</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Experimente o poder da NeuroMind AI em uma conversa real simulada.
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl glass-strong glow-purple">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">NeuroMind Assistant</p>
                  <p className="flex items-center gap-1 text-xs text-green-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" />
                    Online — Neural Engine v4.2
                  </p>
                </div>
              </div>
              <Sparkles className="h-5 w-5 text-purple-400" />
            </div>

            <div className="flex h-[400px] flex-col gap-4 overflow-y-auto p-6">
              <AnimatePresence>
                {conversation.slice(0, visibleMessages).map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      msg.role === "bot" ? "bg-purple-500/20" : "bg-blue-500/20"
                    }`}>
                      {msg.role === "bot" ? (
                        <Bot className="h-4 w-4 text-purple-400" />
                      ) : (
                        <User className="h-4 w-4 text-blue-400" />
                      )}
                    </div>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "bot"
                        ? "bg-white/5"
                        : "bg-gradient-to-r from-blue-600/20 to-purple-600/20"
                    }`}>
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {typing && visibleMessages < conversation.length && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-purple-500/20">
                    <Bot className="h-4 w-4 text-purple-400" />
                  </div>
                  <div className="max-w-[80%] rounded-2xl bg-white/5 px-4 py-3 text-sm">
                    <Typewriter
                      text={conversation[visibleMessages].text}
                      onComplete={handleTypeComplete}
                    />
                  </div>
                </motion.div>
              )}
            </div>

            <div className="flex gap-3 border-t border-white/10 p-4">
              <input
                disabled
                placeholder="Experimente a NeuroMind AI gratuitamente..."
                className="flex-1 rounded-xl bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-muted"
              />
              <button className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-purple-600">
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
