"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  highlight: string;
  rating: number;
  category: "Packaging" | "Design" | "Qualidade" | "Atendimento";
  verified: boolean;
  duration: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Maria Silva",
    role: "Diretora de Marketing",
    company: "TechCorp",
    content:
      "A F.IMA Artes Gráficas superou todas as nossas expectativas. A entrega foi impecável, o acabamento elevou a nossa comunicação visual e o profissionalismo da equipa fez toda a diferença.",
    highlight: "Qualidade excepcional em cada detalhe.",
    rating: 5,
    category: "Qualidade",
    verified: true,
    duration: "3 anos",
  },
  {
    id: 2,
    name: "João Santos",
    role: "CEO",
    company: "Santos & Filhos",
    content:
      "A parceria com a F.IMA é um exemplo de confiança e consistência. Projetos complexos são entregues sempre dentro do prazo e com acabamento premium.",
    highlight: "Parceiro estratégico de alto nível.",
    rating: 5,
    category: "Atendimento",
    verified: true,
    duration: "10+ anos",
  },
  {
    id: 3,
    name: "Ana Costa",
    role: "Gerente",
    company: "Boutique Elegance",
    content:
      "O packaging desenvolvido pela equipa elevou a perceção dos nossos produtos para um novo patamar. O detalhe, o design e a execução foram impecáveis.",
    highlight: "Packaging que transforma marcas.",
    rating: 5,
    category: "Packaging",
    verified: true,
    duration: "2 anos",
  },
  {
    id: 4,
    name: "Pedro Oliveira",
    role: "Fundador",
    company: "StartUp Innovation",
    content:
      "A atenção ao design e a rapidez da execução foram impressionantes. Cada etapa foi acompanhada com clareza e a entrega final superou as expectativas.",
    highlight: "Design com impacto estratégico.",
    rating: 5,
    category: "Design",
    verified: true,
    duration: "1.5 anos",
  },
  {
    id: 5,
    name: "Sofia Mendes",
    role: "Proprietária",
    company: "Design Studio Lisboa",
    content:
      "Os resultados da F.IMA foram decisivos para o sucesso da nossa coleção. O serviço é rápido, flexível e mantém um padrão de qualidade superior.",
    highlight: "Entrega rápida sem perder qualidade.",
    rating: 5,
    category: "Qualidade",
    verified: true,
    duration: "2 anos",
  },
];

const categories = ["Todos", "Packaging", "Design", "Qualidade", "Atendimento"] as const;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [category, setCategory] = useState<typeof categories[number]>("Todos");
  const [direction, setDirection] = useState(0);

  const filteredTestimonials = useMemo(() => {
    if (category === "Todos") return testimonials;
    return testimonials.filter((testimonial) => testimonial.category === category);
  }, [category]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % filteredTestimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [filteredTestimonials.length]);

  const current = filteredTestimonials[index] || filteredTestimonials[0];

  const handleNavigation = (next: boolean) => {
    setDirection(next ? 1 : -1);
    setIndex((prev) => {
      const nextIndex = next ? prev + 1 : prev - 1;
      return (nextIndex + filteredTestimonials.length) % filteredTestimonials.length;
    });
  };

  return (
    <section id="testemunhos" className="relative overflow-hidden py-20 md:py-28 bg-[#F8FAFC]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,193,7,0.13),_transparent_35%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(13,27,62,0.12),_transparent_30%)]" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 mb-6 rounded-full bg-white/80 px-5 py-2 shadow-sm shadow-slate-200 backdrop-blur"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFC107] animate-pulse" />
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-700">Testemunhos</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="heading-section mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
          >
            O que dizem os nossos clientes sobre a F.IMA
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600"
          >
            Prova social com estilo corporativo e detalhes de credibilidade desenhados para projetos que precisam de confiança imediata.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="grid gap-4 lg:grid-cols-[1fr_auto] xl:grid-cols-[1fr_360px]"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { title: "Projetos", value: testimonials.length, accent: "bg-[#0D1B3E]" },
              { title: "Rating Médio", value: "5.0", accent: "bg-[#FFC107]" },
              { title: "Recomendações", value: "100%", accent: "bg-[#4ECDC4]" },
            ].map((stat) => (
              <div key={stat.title} className="rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm transition hover:shadow-md">
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl text-xl text-white ${stat.accent}`}>
                  ★
                </div>
                <p className="mt-5 text-3xl font-semibold text-slate-900">{stat.value}</p>
                <p className="mt-2 text-sm uppercase tracking-[0.2em] text-slate-500">{stat.title}</p>
              </div>
            ))}
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white/95 p-6 shadow-xl shadow-slate-200/60">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Filtro de experiência</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {categories.map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setCategory(option);
                    setIndex(0);
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    category === option
                      ? "bg-[#0D1B3E] text-white shadow-lg"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-14"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: direction >= 0 ? 60 : -60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -60 : 60 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white/95 p-8 shadow-2xl shadow-slate-200/40"
            >
              <div className="absolute -right-10 top-0 h-40 w-40 rounded-full bg-[#FFC107]/15 blur-3xl" />
              <div className="absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-[#0D1B3E]/10 blur-3xl" />

              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-6 lg:max-w-3xl">
                  <div className="flex items-center gap-3 text-[#0D1B3E]">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D1B3E] text-2xl font-bold text-white">{current.name.charAt(0)}</span>
                    <div>
                      <p className="text-lg font-semibold text-slate-900">{current.name}</p>
                      <p className="text-sm text-slate-500">{current.role} • {current.company}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-lg leading-8 text-slate-700">“{current.content}”</p>
                    <p className="rounded-2xl bg-[#FFC107]/10 px-4 py-3 text-sm font-semibold text-[#0D1B3E]">{current.highlight}</p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {Array.from({ length: current.rating }).map((_, starIndex) => (
                      <span key={starIndex} className="text-xl text-[#FFC107]">★</span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 text-slate-700">
                  <div className="flex items-center justify-between text-sm uppercase tracking-[0.25em] text-slate-500">
                    <span>Verificado</span>
                    <span className={current.verified ? "text-emerald-600" : "text-slate-400"}>{current.verified ? "Sim" : "Não"}</span>
                  </div>
                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-sm text-slate-500">Tempo de parceria</p>
                    <p className="mt-1 text-lg font-semibold text-slate-900">{current.duration}</p>
                  </div>
                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-sm text-slate-500">Categoria</p>
                    <p className="mt-1 text-lg font-semibold text-slate-900">{current.category}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <button
              onClick={() => handleNavigation(false)}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              ← Anterior
            </button>
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm shadow-slate-200">
              {filteredTestimonials.map((_, dotIndex) => (
                <button
                  key={dotIndex}
                  onClick={() => setIndex(dotIndex)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === dotIndex ? "w-10 bg-[#FFC107]" : "w-2.5 bg-slate-300"
                  }`}
                  aria-label={`Testemunho ${dotIndex + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() => handleNavigation(true)}
              className="inline-flex items-center justify-center rounded-full bg-[#FFC107] px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-[#e1b100]"
            >
              Seguinte →
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Exibindo {filteredTestimonials.length} testemunhos de {testimonials.length} disponíveis.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
