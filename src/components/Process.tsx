"use client";

import { motion } from "framer-motion";

const steps = [
  {
    label: "Inspiração",
    title: "Briefing Estratégico",
    desc: "Mapeamos objetivos, público e posicionamento para cada projeto.",
  },
  {
    label: "Criatividade",
    title: "Design & Prova",
    desc: "Concebemos artes finais e protótipos que comunicam com impacto.",
  },
  {
    label: "Produção",
    title: "Impressão de Alta Performance",
    desc: "Acompanhamos cada etapa até à entrega do material final.",
  },
  {
    label: "Entrega",
    title: "Pós-venda e Suporte",
    desc: "Garantimos satisfação total e acompanhamento após o projeto.",
  },
];

export default function Process() {
  return (
    <section id="processo" className="section-padding bg-gradient-to-b from-[#0A1223] via-[#07101A] to-[#060A14] text-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-[#FFC107]/10 border border-[#FFC107]/20 mb-6">
            <span className="text-[#FFC107] text-xs uppercase tracking-[0.3em] font-semibold">Processo</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black leading-tight mb-4">Um fluxo claro e confiável do conceito até à entrega.</h2>
          <p className="max-w-3xl mx-auto text-gray-300 text-lg">Cada passo é pensado para reduzir riscos, acelerar timelines e entregar resultados que impressionam.</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.45, delay: index * 0.12 }}
              className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl hover:bg-white/10"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="text-[#FFC107] font-bold text-xs uppercase tracking-[0.3em]">{step.label}</span>
                <div className="w-10 h-10 rounded-2xl bg-[#FFC107]/15 flex items-center justify-center text-[#FFC107] font-bold">{index + 1}</div>
              </div>
              <h3 className="text-2xl font-black text-white mb-4">{step.title}</h3>
              <p className="text-gray-300 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
