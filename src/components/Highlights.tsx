"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const highlights = [
  {
    title: "Impressão Inteligente",
    desc: "Produção otimizada com acabamento premium e cores vibrantes, sempre com total controlo de qualidade.",
    icon: "pi pi-cog",
    gradient: "from-blue-400 to-cyan-500"
  },
  {
    title: "Entrega Expressa",
    desc: "Prazos garantidos com fluxo ágil e suporte dedicado em cada fase do seu projeto.",
    icon: "pi pi-clock",
    gradient: "from-green-400 to-emerald-500"
  },
  {
    title: "Soluções Customizadas",
    desc: "Design estratégico e embalagens que ajudam a sua marca a destacar-se num mercado competitivo.",
    icon: "pi pi-briefcase",
    gradient: "from-purple-400 to-pink-500"
  },
];

const stats = [
  { label: "Linhas de produção", value: "8" },
  { label: "Clientes ativos", value: "220+" },
  { label: "Projetos por ano", value: "1.5K" },
  { label: "Satisfação média", value: "99%" },
];

export default function Highlights() {
  return (
    <section id="diferenciais" className="relative overflow-hidden bg-gradient-to-br from-[#0D1B3E] via-[#07101A] to-[#060A14] text-white py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,193,7,0.18),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.08),_transparent_20%)]" />
      <div className="relative container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white/10 border border-white/10 mb-6">
              <span className="text-[#FFC107] text-xs uppercase tracking-[0.3em] font-semibold">Diferenciais</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
              Processos gráficos de alta performance para marcas exigentes.
            </h2>
            <p className="max-w-2xl text-gray-200 text-lg leading-relaxed mb-10">
              Unimos controle de cor, acabamento de alto padrão e logística eficiente para oferecer uma produção gráfica confiável e ágil.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-12">
              {stats.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="rounded-3xl bg-white/5 border border-white/10 p-6 backdrop-blur-xl hover:bg-white/10 transition-all duration-300 hover:scale-105"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-3xl font-black text-[#FFC107] mb-2">{item.value}</div>
                  <div className="text-sm text-gray-300">{item.label}</div>
                </motion.div>
              ))}
            </div>

            <div className="grid gap-5">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="rounded-3xl p-6 border border-white/10 bg-white/5 hover:border-[#FFC107] hover:bg-white/15 shadow-xl transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                      <i className={`${item.icon} text-xl text-white`} />
                    </div>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative grid gap-6"
          >
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl bg-[#0D1B3E]/70">
              <div className="relative h-[420px]">
                <Image
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80"
                  alt="Impressão industrial"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B1A]/90 via-transparent to-transparent" />
                <div className="absolute left-6 bottom-6 text-white">
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-[#FFC107]/80 font-semibold">Visão de produção</span>
                  <h3 className="mt-3 text-3xl font-black leading-tight">Elevamos cada detalhe da sua impressão.</h3>
                </div>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <motion.div
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-xl hover:scale-105 transition-transform"
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative h-40">
                  <Image
                    src="https://images.unsplash.com/photo-1581094657122-3b23871f7c46?auto=format&fit=crop&w=1200&q=80"
                    alt="Corte e acabamento"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 text-white">
                  <h4 className="font-bold text-lg mb-2">Acabamento Premium</h4>
                  <p className="text-sm text-gray-300">Qualidade tátil e visual para cada peça produzida.</p>
                </div>
              </motion.div>
              <motion.div
                className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-xl hover:scale-105 transition-transform"
                whileHover={{ scale: 1.05 }}
              >
                <div className="relative h-40">
                  <Image
                    src="https://images.unsplash.com/photo-1556742502-ec7c0e9f8717?auto=format&fit=crop&w=1200&q=80"
                    alt="Design editorial"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 text-white">
                  <h4 className="font-bold text-lg mb-2">Design Estratégico</h4>
                  <p className="text-sm text-gray-300">Identidade visual criada para impactar e vender mais.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
