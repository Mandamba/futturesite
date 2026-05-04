"use client";

import Image from "next/image";
import Link from "next/link";
import Logo from "./Logo";
import AnimatedLetters from "./AnimatedLetters";
import CountUp from "./CountUp";
import { useInView } from "../hooks/useInView";
import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const slides = [
  {
    title: "Impressão industrial de alta velocidade",
    description:
      "Produzimos embalagens, catálogos e materiais promocionais com acabamento premium e cores vibrantes.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    accent: "from-[#FFC107] via-[#FFB300] to-[#FF8F00]",
  },
  {
    title: "Acabamento perfeito para cada peça",
    description:
      "Automatizamos corte, dobra e montagem para resultados consistentes e profissionais.",
    image:
      "https://images.unsplash.com/photo-1581091012184-05f36a2a6b37?auto=format&fit=crop&w=1200&q=80",
    accent: "from-[#A9C7FF] via-[#6A8BFF] to-[#3B5BFF]",
  },
  {
    title: "Design estratégico e provas fiáveis",
    description:
      "Validamos arte final de forma rápida para garantir que tudo sai exatamente como planeado.",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
    accent: "from-[#4ADE80] via-[#22C55E] to-[#16A34A]",
  },
];

const features = [
  {
    value: "20+",
    label: "Anos de mercado",
    icon: "pi pi-briefcase",
    gradient: "from-[#FFC107] via-[#FFB300] to-[#FF8F00]",
  },
  {
    value: "220+",
    label: "Clientes ativos",
    icon: "pi pi-users",
    gradient: "from-[#A9C7FF] via-[#6A8BFF] to-[#3B5BFF]",
  },
  {
    value: "8",
    label: "Linhas de produção",
    icon: "pi pi-cog",
    gradient: "from-[#4ADE80] via-[#22C55E] to-[#16A34A]",
  },
  {
    value: "99%",
    label: "Satisfação garantida",
    icon: "pi pi-thumbs-up",
    gradient: "from-[#F472B6] via-[#EC4899] to-[#DB2777]",
  },
];

export default function Hero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  const [par, setPar] = useState({ x: 0, y: 0 });
  const [activeSlide, setActiveSlide] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = e.currentTarget as HTMLElement;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * 20;
    setPar({ x, y });
  };

  const resetPar = () => setPar({ x: 0, y: 0 });

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, -100]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -50]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.8]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    },
  };

  const slideVariants = {
    enter: { opacity: 0, scale: 1.1, filter: "blur(10px)" },
    center: { opacity: 1, scale: 1, filter: "blur(0px)" },
    exit: { opacity: 0, scale: 0.95, filter: "blur(5px)" },
  };

  return (
    <section
      id="inicio"
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#0A0F34] via-[#0D1B3E] to-[#020611]"
    >
      {/* Enhanced Background Effects */}
      <motion.div className="absolute inset-0" style={{ y: y1 }}>
        {/* Primary gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F34]/95 via-[#0D1B3E]/90 to-[#020611]/95" />

        {/* Animated mesh gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,193,7,0.12),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(169,199,255,0.08),transparent_50%),radial-gradient(circle_at_40%_80%,rgba(255,193,7,0.06),transparent_50%)] animate-pulse" />

        {/* Floating orbs with enhanced animation */}
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 rounded-full bg-gradient-to-r from-[#FFC107]/12 to-[#A9C7FF]/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.6, 0.8, 0.6],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-32 right-32 w-[480px] h-[480px] rounded-full bg-gradient-to-l from-[#A9C7FF]/10 to-[#FFC107]/8 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 0.7, 0.5],
            x: [0, -40, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-[#0A0F34]/25 to-transparent blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
            delay: 4,
          }}
        />

        {/* Enhanced animated particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-[#FFC107]/60 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeInOut",
              }}
            />
          ))}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={`blue-${i}`}
              className="absolute w-2 h-2 bg-[#A9C7FF]/40 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                right: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -120, 0],
                opacity: [0, 0.8, 0],
                scale: [0, 1.2, 0],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 4,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32"
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetPar}
        style={{ opacity }}
      >
        <motion.div
          className="grid lg:grid-cols-[1.1fr_0.9fr] gap-20 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
        >
          <motion.div
            className="space-y-12"
            variants={itemVariants}
            style={{ y: y2 }}
          >
            <motion.div
              className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl px-6 py-3 text-xs uppercase tracking-[0.4em] text-white/90 shadow-2xl"
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(255, 193, 7, 0.1)",
                borderColor: "rgba(255, 193, 7, 0.4)",
                boxShadow: "0 10px 40px -10px rgba(255, 193, 7, 0.3)",
              }}
              transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
              initial={{ opacity: 0, scale: 0.9, y: -30, filter: "blur(5px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
            >
              <motion.div
                className="w-2 h-2 bg-[#FFC107] rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.span
                className="font-semibold text-[#FFC107]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Produção integrada
              </motion.span>
              <motion.span
                className="hidden sm:inline text-white/80"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                Branding, packaging e impressão industrial
              </motion.span>
            </motion.div>

            <motion.div className="space-y-8 max-w-4xl" variants={itemVariants}>
              <motion.h1
                className="text-6xl sm:text-7xl lg:text-8xl font-black leading-[0.9] tracking-[-0.06em] text-white"
                variants={itemVariants}
              >
                {"Impressão premium com agilidade industrial para marcas exigentes."
                  .split(" ")
                  .map((word, index) => (
                    <motion.span
                      key={index}
                      className="inline-block mr-5 relative hover:z-10"
                    >
                      {word}
                    </motion.span>
                  ))}
              </motion.h1>
              <motion.p
                className="max-w-3xl text-xl sm:text-2xl text-gray-200 leading-relaxed font-light"
                variants={itemVariants}
                initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  delay: 1.4,
                  duration: 1.2,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
              >
                Da embalagem ao material de comunicação, entregamos{" "}
                <motion.span
                  className="text-[#FFC107] font-semibold relative"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2.0, duration: 0.8 }}
                  whileHover={{
                    textShadow: "0 0 20px rgba(255, 193, 7, 0.8)",
                    scale: 1.05,
                  }}
                >
                  acabamento de alto impacto
                  <motion.span
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FFC107] to-transparent"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.4 }}
                  />
                </motion.span>
                , controlo de cor rigoroso e disponibilidade rápida para
                projetos com prazos apertados.
              </motion.p>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row items-center gap-6"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 50px -15px rgba(255, 193, 7, 0.6)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, type: "spring", stiffness: 400 }}
              >
                <Link href="#contacto">
                  <motion.button
                    className="group relative btn-primary w-full sm:w-auto px-10 py-5 text-lg font-semibold overflow-hidden rounded-2xl"
                    whileHover={{
                      backgroundColor: "#FFC107",
                      color: "#0A0F34",
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    <motion.span
                      className="relative z-10 flex items-center gap-3"
                      initial={{ y: 0 }}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      Solicitar Orçamento
                      <motion.i
                        className="pi pi-arrow-right"
                        initial={{ x: 0 }}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#FFC107] to-[#FFB300] rounded-2xl"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                      style={{ originX: 0 }}
                    />
                    <motion.div
                      className="absolute inset-0 bg-white/20 rounded-2xl"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </Link>
              </motion.div>
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 20px 50px -15px rgba(255, 255, 255, 0.3)",
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3, type: "spring", stiffness: 400 }}
              >
                <Link href="#portfolio">
                  <motion.button
                    className="group relative btn-secondary w-full sm:w-auto px-10 py-5 text-lg font-semibold overflow-hidden rounded-2xl border-2 border-white/30"
                    whileHover={{
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      borderColor: "#FFC107",
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    <motion.span
                      className="relative z-10 flex items-center gap-3"
                      initial={{ y: 0 }}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      Ver Portfólio
                      <motion.i
                        className="pi pi-eye"
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.2 }}
                        transition={{ duration: 0.2 }}
                      />
                    </motion.span>
                    <motion.div
                      className="absolute inset-0 bg-white/10 rounded-2xl"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                      style={{ originX: 0 }}
                    />
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 gap-6"
              variants={itemVariants}
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.label}
                  className="group relative rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 p-8 text-center transition-all duration-700 hover:border-[#FFC107]/70 hover:bg-gradient-to-br hover:from-white/15 hover:to-white/10 cursor-pointer overflow-hidden"
                  variants={itemVariants}
                  whileHover={{
                    scale: 1.12,
                    y: -12,
                    boxShadow:
                      "0 30px 60px -20px rgba(0, 0, 0, 0.8), 0 0 40px rgba(255, 193, 7, 0.15)",
                    borderColor: "rgba(255, 193, 7, 0.7)",
                  }}
                  transition={{ duration: 0.5, type: "spring", stiffness: 300 }}
                  initial={{
                    opacity: 0,
                    scale: 0.8,
                    y: 60,
                    filter: "blur(10px)",
                  }}
                  animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                  whileInView={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  viewport={{ once: true }}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Enhanced glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFC107]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl blur-sm" />

                  {/* Animated border gradient */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-[#FFC107]/30 to-transparent opacity-0 group-hover:opacity-100"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  <motion.div
                    className="flex justify-center mb-4"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      delay: 0.8 + index * 0.2,
                      duration: 0.8,
                      type: "spring",
                      stiffness: 200,
                    }}
                  >
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <i className={`${feature.icon} text-white text-xl`} />
                    </div>
                  </motion.div>

                  <motion.div
                    className="text-5xl font-black text-[#FFC107] relative z-10 mb-3"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      delay: 1.0 + index * 0.2,
                      duration: 0.8,
                      type: "spring",
                      stiffness: 200,
                    }}
                    whileHover={{
                      scale: 1.1,
                      textShadow:
                        "0 0 25px rgba(255, 193, 7, 0.9), 0 0 50px rgba(255, 193, 7, 0.5)",
                      transition: { duration: 0.4 },
                    }}
                  >
                    {feature.value}
                  </motion.div>
                  <motion.div
                    className="text-xs uppercase tracking-[0.4em] text-gray-300 mt-3 relative z-10 font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + index * 0.2, duration: 0.6 }}
                  >
                    {feature.label}
                  </motion.div>

                  {/* Enhanced floating particles */}
                  <motion.div
                    className="absolute top-3 right-3 w-1.5 h-1.5 bg-[#FFC107]/60 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{ scale: [1, 1.5, 1], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  />
                  <motion.div
                    className="absolute bottom-4 left-4 w-1 h-1 bg-white/40 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{ scale: [1, 1.3, 1], opacity: [0, 0.8, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
                  />
                  <motion.div
                    className="absolute top-1/2 left-2 w-0.5 h-0.5 bg-[#A9C7FF]/50 rounded-full opacity-0 group-hover:opacity-100"
                    animate={{ scale: [1, 1.8, 1], opacity: [0, 1, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="relative"
            style={{
              transform: `translate3d(${par.x * 0.4}px, ${par.y * 0.4}px, 0)`,
              y: y2,
            }}
            variants={itemVariants}
          >
            <motion.div
              key={activeSlide}
              initial={{
                opacity: 0,
                scale: 1.08,
                filter: "blur(20px)",
                rotateY: -15,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                rotateY: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
                filter: "blur(12px)",
                rotateY: 15,
              }}
              transition={{
                duration: 1.4,
                ease: [0.25, 0.46, 0.45, 0.94],
                filter: { duration: 1.0 },
              }}
              className="relative overflow-hidden rounded-[3rem] border border-white/30 shadow-[0_50px_100px_-50px_rgba(0,0,0,0.9)] bg-gradient-to-br from-white/15 to-white/8 backdrop-blur-2xl"
              style={{
                boxShadow:
                  "0 50px 100px -50px rgba(0,0,0,0.9), inset 0 1px 0 rgba(255,255,255,0.15)",
              }}
            >
              {/* Enhanced glassmorphism overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-black/30 rounded-[3rem]" />

              <div className="relative h-[640px] w-full overflow-hidden rounded-[3rem]">
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${slides[activeSlide].accent} opacity-20`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.2 }}
                  transition={{ duration: 1.5 }}
                />
                <Image
                  src={slides[activeSlide].image}
                  alt={slides[activeSlide].title}
                  fill
                  className="object-cover transition-all duration-1200 hover:scale-105"
                  priority
                />

                {/* Dynamic overlay with enhanced gradients */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/15 to-black/70 rounded-[3rem]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent rounded-[3rem]" />
              </div>

              {/* Enhanced content overlay */}
              <div className="absolute top-10 left-10 flex flex-wrap gap-4">
                <motion.span
                  className="rounded-full bg-black/50 backdrop-blur-2xl px-6 py-4 text-sm uppercase tracking-[0.4em] text-[#FFC107] font-bold border border-[#FFC107]/30 shadow-2xl"
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    x: -30,
                    filter: "blur(5px)",
                  }}
                  animate={{ opacity: 1, scale: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.6, duration: 0.7 }}
                  whileHover={{
                    scale: 1.08,
                    backgroundColor: "rgba(255, 193, 7, 0.15)",
                    borderColor: "rgba(255, 193, 7, 0.5)",
                    boxShadow: "0 10px 30px -5px rgba(255, 193, 7, 0.4)",
                  }}
                >
                  Artes finais
                </motion.span>
                <motion.span
                  className="rounded-full bg-black/50 backdrop-blur-2xl px-6 py-4 text-sm uppercase tracking-[0.4em] text-white/95 font-semibold border border-white/20 shadow-2xl"
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    x: -30,
                    filter: "blur(5px)",
                  }}
                  animate={{ opacity: 1, scale: 1, x: 0, filter: "blur(0px)" }}
                  transition={{ delay: 0.8, duration: 0.7 }}
                  whileHover={{
                    scale: 1.08,
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderColor: "rgba(255, 255, 255, 0.4)",
                    boxShadow: "0 10px 30px -5px rgba(255, 255, 255, 0.2)",
                  }}
                >
                  Acabamento VIP
                </motion.span>
              </div>

              <div className="absolute bottom-10 left-10 right-10 text-white">
                <motion.p
                  className="text-lg uppercase tracking-[0.35em] text-[#FFC107]/90 font-bold mb-6"
                  initial={{ opacity: 0, y: 25, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 1.0, duration: 0.7 }}
                >
                  Produção avançada
                </motion.p>
                <motion.h3
                  className="text-5xl lg:text-6xl font-black leading-tight mb-6"
                  initial={{ opacity: 0, y: 35, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 1.2, duration: 0.9 }}
                >
                  {slides[activeSlide].title}
                </motion.h3>
                <motion.p
                  className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed font-light"
                  initial={{ opacity: 0, y: 25, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: 1.4, duration: 0.8 }}
                >
                  {slides[activeSlide].description}
                </motion.p>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-3 gap-4 mt-8"
              variants={itemVariants}
            >
              {slides.map((slide, index) => (
                <motion.button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`group relative overflow-hidden rounded-3xl border-2 transition-all duration-500 ${
                    activeSlide === index
                      ? "border-[#FFC107] shadow-2xl"
                      : "border-white/30 hover:border-[#FFC107]/80"
                  }`}
                  whileHover={{
                    scale: 1.08,
                    y: -8,
                    transition: {
                      duration: 0.4,
                      type: "spring",
                      stiffness: 400,
                    },
                  }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    borderColor:
                      activeSlide === index
                        ? "#FFC107"
                        : "rgba(255, 255, 255, 0.3)",
                    boxShadow:
                      activeSlide === index
                        ? "0 15px 40px -10px rgba(255, 193, 7, 0.6), 0 0 30px rgba(255, 193, 7, 0.2)"
                        : "none",
                  }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="relative h-28 w-full overflow-hidden rounded-3xl">
                    <Image
                      src={slide.image}
                      alt={slide.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-3xl" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-xs text-white">
                    <div className="font-bold text-sm">{slide.title}</div>
                  </div>
                  {activeSlide === index && (
                    <motion.div
                      className="absolute inset-0 bg-[#FFC107]/20 rounded-3xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.button>
              ))}
            </motion.div>

            <motion.div
              className="mt-8 grid grid-cols-2 gap-6"
              variants={itemVariants}
            >
              <motion.div
                className="rounded-3xl bg-gradient-to-br from-white/12 to-white/8 backdrop-blur-2xl border border-white/30 p-8 hover:bg-gradient-to-br hover:from-white/18 hover:to-white/12 transition-all duration-700 shadow-2xl hover:shadow-[0_25px_50px_-20px_rgba(0,0,0,0.9)] overflow-hidden group"
                whileHover={{
                  scale: 1.05,
                  y: -8,
                  boxShadow:
                    "0 25px 50px -20px rgba(0, 0, 0, 0.9), 0 0 35px rgba(255, 193, 7, 0.15)",
                }}
                transition={{ duration: 0.5, type: "spring", stiffness: 300 }}
                initial={{ opacity: 0, scale: 0.9, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                viewport={{ once: true }}
              >
                {/* Enhanced glass effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl" />

                <div className="relative z-10">
                  <motion.div
                    className="text-lg uppercase tracking-[0.4em] text-[#FFC107] font-bold mb-6"
                    initial={{ opacity: 0, x: -25, filter: "blur(3px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ delay: 1.6, duration: 0.7 }}
                  >
                    Entrega prime
                  </motion.div>
                  <motion.div
                    className="font-black text-5xl text-white mb-4"
                    initial={{ scale: 0, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      delay: 1.8,
                      duration: 0.9,
                      type: "spring",
                      stiffness: 200,
                    }}
                    whileHover={{
                      scale: 1.08,
                      color: "#FFC107",
                      textShadow:
                        "0 0 20px rgba(255, 193, 7, 0.8), 0 0 40px rgba(255, 193, 7, 0.4)",
                      transition: { duration: 0.4 },
                    }}
                  >
                    8 dias
                  </motion.div>
                  <motion.p
                    className="text-sm text-gray-300 leading-relaxed"
                    initial={{ opacity: 0, y: 20, filter: "blur(3px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: 2.0, duration: 0.6 }}
                  >
                    Do briefing à produção final.
                  </motion.p>
                </div>

                {/* Animated corner accent */}
                <motion.div
                  className="absolute top-0 right-0 w-0 h-0 border-l-[25px] border-l-transparent border-t-[25px] border-t-[#FFC107]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  animate={{ rotate: [0, 90, 180, 270, 360] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
              <motion.div
                className="rounded-3xl bg-gradient-to-br from-white/12 to-white/8 backdrop-blur-2xl border border-white/30 p-8 hover:bg-gradient-to-br hover:from-white/18 hover:to-white/12 transition-all duration-700 shadow-2xl hover:shadow-[0_25px_50px_-20px_rgba(0,0,0,0.9)] overflow-hidden group"
                whileHover={{
                  scale: 1.05,
                  y: -8,
                  boxShadow:
                    "0 25px 50px -20px rgba(0, 0, 0, 0.9), 0 0 35px rgba(169, 199, 255, 0.15)",
                }}
                transition={{ duration: 0.5, type: "spring", stiffness: 300 }}
                initial={{ opacity: 0, scale: 0.9, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                viewport={{ once: true }}
                style={{ animationDelay: "0.3s" }}
              >
                {/* Enhanced glass effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl" />

                <div className="relative z-10">
                  <motion.div
                    className="text-lg uppercase tracking-[0.4em] text-[#FFC107] font-bold mb-6"
                    initial={{ opacity: 0, x: -25, filter: "blur(3px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{ delay: 1.7, duration: 0.7 }}
                  >
                    Suporte dedicado
                  </motion.div>
                  <motion.div
                    className="font-black text-5xl text-white mb-4"
                    initial={{ scale: 0, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      delay: 1.9,
                      duration: 0.9,
                      type: "spring",
                      stiffness: 200,
                    }}
                    whileHover={{
                      scale: 1.08,
                      color: "#A9C7FF",
                      textShadow:
                        "0 0 20px rgba(169, 199, 255, 0.8), 0 0 40px rgba(169, 199, 255, 0.4)",
                      transition: { duration: 0.4 },
                    }}
                  >
                    24/7
                  </motion.div>
                  <motion.p
                    className="text-sm text-gray-300 leading-relaxed"
                    initial={{ opacity: 0, y: 20, filter: "blur(3px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ delay: 2.1, duration: 0.6 }}
                  >
                    Acompanhamento completo em todas as fases.
                  </motion.p>
                </div>

                {/* Animated corner accent */}
                <motion.div
                  className="absolute top-0 right-0 w-0 h-0 border-l-[25px] border-l-transparent border-t-[25px] border-t-[#A9C7FF]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  animate={{ rotate: [360, 270, 180, 90, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
