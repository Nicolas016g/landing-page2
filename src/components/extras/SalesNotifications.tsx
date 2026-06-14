"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";

const notifications = [
  { name: "Carlos M.", city: "São Paulo", plan: "Professional" },
  { name: "Ana R.", city: "Rio de Janeiro", plan: "Enterprise" },
  { name: "Pedro L.", city: "Belo Horizonte", plan: "Starter" },
  { name: "Mariana S.", city: "Curitiba", plan: "Professional" },
  { name: "Rafael T.", city: "Porto Alegre", plan: "Enterprise" },
  { name: "Juliana F.", city: "Brasília", plan: "Professional" },
];

export function SalesNotifications() {
  const [current, setCurrent] = useState<typeof notifications[0] | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const show = () => {
      setCurrent(notifications[index % notifications.length]);
      setIndex((i) => i + 1);
      setTimeout(() => setCurrent(null), 4000);
    };

    const initial = setTimeout(show, 5000);
    const interval = setInterval(show, 12000);
    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, [index]);

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          className="fixed bottom-6 left-6 z-50 max-w-xs rounded-xl glass-strong p-4 glow-blue"
        >
          <div className="flex items-start gap-3">
            <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
            <div>
              <p className="text-sm font-medium">
                {current.name} de {current.city}
              </p>
              <p className="text-xs text-muted">
                acabou de assinar o plano{" "}
                <span className="text-blue-400">{current.plan}</span>
              </p>
              <p className="mt-1 text-[10px] text-muted/60">há poucos segundos</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
