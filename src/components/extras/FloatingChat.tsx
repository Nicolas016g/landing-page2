"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, MessageCircle, Send, X } from "lucide-react";
import { useState } from "react";

const quickReplies = [
  "Quero conhecer os planos",
  "Como funciona a IA?",
  "Agendar demonstração",
];

export function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Olá! Sou o assistente NeuroMind. Como posso ajudar você a transformar sua empresa hoje?" },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Excelente pergunta! Nossa equipe pode mostrar como a NeuroMind AI pode aumentar sua produtividade em até 500%. Deseja agendar uma demonstração gratuita?",
        },
      ]);
    }, 1200);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] overflow-hidden rounded-2xl glass-strong glow-purple"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-blue-600/20 to-purple-600/20 px-4 py-3">
              <div className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-blue-400" />
                <span className="text-sm font-semibold">NeuroMind Assistant</span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Fechar chat">
                <X className="h-4 w-4 text-muted" />
              </button>
            </div>

            <div className="flex h-64 flex-col gap-3 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                    msg.role === "bot"
                      ? "self-start bg-white/5"
                      : "self-end bg-gradient-to-r from-blue-600/30 to-purple-600/30"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 px-4 pb-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => sendMessage(reply)}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted transition-colors hover:border-blue-500/50 hover:text-white"
                >
                  {reply}
                </button>
              ))}
            </div>

            <div className="flex gap-2 border-t border-white/10 p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Digite sua mensagem..."
                className="flex-1 rounded-lg bg-white/5 px-3 py-2 text-sm outline-none placeholder:text-muted"
              />
              <button
                onClick={() => sendMessage(input)}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600"
                aria-label="Enviar"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 glow-blue"
        aria-label="Abrir chat"
        data-cursor-hover
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </>
  );
}
