"use client";

import Image from "next/image";
import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  subcategory?: string;
  image: string;
  images?: string[];
  description: string;
  client?: string;
  year: string;
  duration?: string;
  technologies?: string[];
  results?: string[];
  challenge?: string;
  solution?: string;
  featured?: boolean;
}

const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Catálogo Premium para Marca de Luxo",
    category: "Editorial",
    subcategory: "Catálogos",
    image: "https://images.unsplash.com/photo-1503387762-59a3a3b1d2f4?q=80&w=1200&auto=format",
    images: [
      "https://images.unsplash.com/photo-1503387762-59a3a3b1d2f4?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format"
    ],
    description: "Catálogo premium de 120 páginas para marca de cosméticos de luxo, com acabamento especial e fotografias profissionais.",
    client: "Luxury Cosmetics Ltd",
    year: "2024",
    duration: "45 dias",
    technologies: ["Impressão Offset", "Papel Couché 150g", "Verniz UV", "Encadernação Japonesa"],
    results: ["98% Satisfação do Cliente", "Distribuição em 50 pontos de venda", "Aumento de 35% nas vendas"],
    challenge: "Criar um catálogo que transmitisse luxo e sofisticação mantendo custos controlados.",
    solution: "Utilizamos técnicas de impressão premium combinadas com design minimalista e fotografias de alta qualidade.",
    featured: true
  },
  {
    id: 2,
    title: "Embalagem Sustentável para Produto Orgânico",
    category: "Packaging",
    subcategory: "Embalagens",
    image: "https://images.unsplash.com/photo-1523411977496-588b3d7c6a87?q=80&w=1200&auto=format",
    images: [
      "https://images.unsplash.com/photo-1523411977496-588b3d7c6a87?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1200&auto=format"
    ],
    description: "Embalagem ecológica para linha de produtos orgânicos, utilizando materiais recicláveis e design inovador.",
    client: "GreenLife Organics",
    year: "2024",
    duration: "30 dias",
    technologies: ["Papel Reciclado", "Tinta à Base d'Água", "Impressão Digital", "Die-cutting"],
    results: ["Certificação Ecológica", "Redução de 40% no custo de produção", "Aumento de 25% na percepção de valor"],
    challenge: "Desenvolver embalagem sustentável sem comprometer a qualidade visual e proteção do produto.",
    solution: "Combinamos materiais recicláveis com técnicas de impressão modernas e design inteligente.",
    featured: true
  },
  {
    id: 3,
    title: "Sistema de Identidade Visual Completo",
    category: "Design",
    subcategory: "Branding",
    image: "https://images.unsplash.com/photo-1523411971758-6a573d9d8f9f?q=80&w=1200&auto=format",
    images: [
      "https://images.unsplash.com/photo-1523411971758-6a573d9d8f9f?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=1200&auto=format"
    ],
    description: "Sistema completo de identidade visual incluindo logotipo, cartões de visita, papelaria e sinalética.",
    client: "TechStart Solutions",
    year: "2024",
    duration: "60 dias",
    technologies: ["Design Gráfico", "Impressão Digital", "Vinil adesivo", "Acabamento Especial"],
    results: ["Reconhecimento de marca aumentado 200%", "Implementação em 15 pontos de contato", "ROI de 300% no primeiro ano"],
    challenge: "Criar identidade visual moderna e escalável para startup em crescimento.",
    solution: "Desenvolvemos sistema modular que cresce com a empresa, utilizando design system consistente.",
    featured: true
  },
  {
    id: 4,
    title: "Revista Corporativa Anual",
    category: "Editorial",
    subcategory: "Revistas",
    image: "https://images.unsplash.com/photo-1523411551123-54b9d0f1f4d7?q=80&w=1200&auto=format",
    images: [
      "https://images.unsplash.com/photo-1523411551123-54b9d0f1f4d7?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format"
    ],
    description: "Revista corporativa de 80 páginas apresentando resultados anuais, cases de sucesso e visão estratégica.",
    client: "Global Industries Corp",
    year: "2023",
    duration: "90 dias",
    technologies: ["Impressão Offset", "Papel Couché 100g", "Verniz Seletivo", "Encadernação Costurada"],
    results: ["Distribuição para 5000 stakeholders", "Taxa de leitura de 85%", "Feedback positivo de 95% dos leitores"],
    challenge: "Criar revista que fosse informativa, visualmente atraente e alinhada com valores corporativos.",
    solution: "Utilizamos storytelling visual combinado com infográficos e fotografias corporativas de alta qualidade."
  },
  {
    id: 5,
    title: "Campanha de Cartazes para Evento Corporativo",
    category: "Comunicação",
    subcategory: "Eventos",
    image: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1200&auto=format",
    images: [
      "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200&auto=format"
    ],
    description: "Série completa de cartazes para evento corporativo internacional, incluindo versões indoor e outdoor.",
    client: "International Summit Ltd",
    year: "2023",
    duration: "21 dias",
    technologies: ["Impressão Digital", "Papel Fotográfico", "Lona Front-lit", "Instalação Profissional"],
    results: ["Cobertura de 2000m²", "Alcance de 50.000 pessoas", "Engajamento de 78% dos participantes"],
    challenge: "Criar cartazes impactantes que fossem visíveis tanto de longe quanto de perto.",
    solution: "Utilizamos tipografia hierárquica e elementos visuais que funcionam em diferentes escalas."
  },
  {
    id: 6,
    title: "Embalagem Premium para Produto de Luxo",
    category: "Packaging",
    subcategory: "Luxo",
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format",
    images: [
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format"
    ],
    description: "Embalagem premium para joalheria de luxo, com acabamentos especiais e sistema de abertura sofisticado.",
    client: "Elegant Jewels Co",
    year: "2023",
    duration: "45 dias",
    technologies: ["Couro Sintético Premium", "Impressão UV", "Técnicas de Relevo", "Fechamento Magnético"],
    results: ["Aumento de 150% no valor percebido", "Posicionamento premium consolidado", "Vendas aumentadas 80%"],
    challenge: "Criar embalagem que refletisse o valor premium do produto interno.",
    solution: "Utilizamos materiais nobres e técnicas artesanais combinadas com produção industrial."
  },
  {
    id: 7,
    title: "Sistema de Sinalização para Shopping Center",
    category: "Comunicação",
    subcategory: "Sinalização",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1582653291997-079a1c04e5a1?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?q=80&w=1200&auto=format"
    ],
    description: "Sistema completo de sinalização para shopping center incluindo placas direcionais, totens e displays digitais.",
    client: "Metro Shopping Center",
    year: "2023",
    duration: "120 dias",
    technologies: ["ACM Composto", "Impressão Digital UV", "LED Displays", "Instalação Estrutural"],
    results: ["Navegação melhorada 300%", "Satisfação dos lojistas aumentada 95%", "ROI de 250% em 6 meses"],
    challenge: "Criar sistema de sinalização que fosse informativo, esteticamente agradável e durável.",
    solution: "Desenvolvemos design system unificado com materiais premium e tecnologia LED integrada."
  },
  {
    id: 8,
    title: "Livro de Arte Fotográfica",
    category: "Editorial",
    subcategory: "Livros",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200&auto=format",
    images: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format",
      "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=1200&auto=format"
    ],
    description: "Livro de arte fotográfica de 200 páginas com fotografias de alta resolução e acabamento premium.",
    client: "Artistic Visions Studio",
    year: "2023",
    duration: "75 dias",
    technologies: ["Impressão Fine Art", "Papel Hahnemühle", "Encadernação em Couro", "Caixa Personalizada"],
    results: ["Edição limitada de 500 exemplares", "100% vendido em pré-venda", "Exposição em 12 galerias"],
    challenge: "Reproduzir fotografias artísticas com fidelidade máxima mantendo qualidade premium.",
    solution: "Utilizamos técnicas de impressão fine art e materiais especiais para preservar a integridade das imagens."
  }
];

const categories = ["Todos", "Editorial", "Packaging", "Design", "Comunicação"];
const subcategories = ["Todos", "Catálogos", "Revistas", "Livros", "Embalagens", "Luxo", "Branding", "Eventos", "Sinalização"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [activeSubcategory, setActiveSubcategory] = useState("Todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [modal, setModal] = useState<{ open: boolean; item?: PortfolioItem; currentImageIndex?: number }>({ open: false });
  const [sortBy, setSortBy] = useState<"recent" | "featured" | "alphabetical">("recent");

  const itemsPerPage = 6;

  // Filter and search logic
  const filteredAndSearchedItems = useMemo(() => {
    let filtered = portfolioItems;

    // Category filter
    if (activeCategory !== "Todos") {
      filtered = filtered.filter(item => item.category === activeCategory);
    }

    // Subcategory filter
    if (activeSubcategory !== "Todos") {
      filtered = filtered.filter(item => item.subcategory === activeSubcategory);
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.client?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.technologies?.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Sort
    switch (sortBy) {
      case "recent":
        filtered.sort((a, b) => parseInt(b.year) - parseInt(a.year));
        break;
      case "featured":
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      case "alphabetical":
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }

    return filtered;
  }, [activeCategory, activeSubcategory, searchTerm, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSearchedItems.length / itemsPerPage);
  const paginatedItems = filteredAndSearchedItems.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openModal = (item: PortfolioItem) => setModal({ open: true, item, currentImageIndex: 0 });
  const closeModal = () => setModal({ open: false });

  const nextImage = () => {
    if (modal.item?.images && modal.currentImageIndex !== undefined) {
      setModal(prev => ({
        ...prev,
        currentImageIndex: (prev.currentImageIndex! + 1) % modal.item!.images!.length
      }));
    }
  };

  const prevImage = () => {
    if (modal.item?.images && modal.currentImageIndex !== undefined) {
      setModal(prev => ({
        ...prev,
        currentImageIndex: (prev.currentImageIndex! - 1 + modal.item!.images!.length) % modal.item!.images!.length
      }));
    }
  };

  // Statistics
  const stats = useMemo(() => {
    const totalProjects = portfolioItems.length;
    const totalCategories = new Set(portfolioItems.map(item => item.category)).size;
    const featuredProjects = portfolioItems.filter(item => item.featured).length;
    const avgDuration = portfolioItems.reduce((acc, item) => {
      const duration = parseInt(item.duration?.replace(' dias', '') || '0');
      return acc + duration;
    }, 0) / totalProjects;

    return { totalProjects, totalCategories, featuredProjects, avgDuration: Math.round(avgDuration) };
  }, []);

  return (
    <section id="portfolio" className="section-padding bg-gradient-to-br from-slate-50 via-white to-blue-50/20 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#FFC107]/8 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#0A0F34]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-[#A9C7FF]/3 via-transparent to-[#FFC107]/2 rounded-full blur-3xl" />

        {/* Animated particles */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-[#FFC107]/30 rounded-full animate-ping" />
        <div className="absolute bottom-40 right-32 w-1.5 h-1.5 bg-[#A9C7FF]/40 rounded-full animate-ping" style={{ animationDelay: "1s" }} />
        <div className="absolute top-3/4 left-1/4 w-1 h-1 bg-white/50 rounded-full animate-ping" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#FFC107]/10 to-[#A9C7FF]/10 rounded-full mb-8 border border-[#FFC107]/20 backdrop-blur-sm"
            initial={{ opacity: 0, scale: 0.8, y: -20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 30px -10px rgba(255, 193, 7, 0.3)"
            }}
          >
            <span className="text-[#0D1B3E] font-bold text-sm tracking-wide">Portfólio Profissional</span>
            <div className="w-2 h-2 bg-[#FFC107] rounded-full animate-pulse" />
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0D1B3E] leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Projetos que{" "}
            <span className="bg-gradient-to-r from-[#FFC107] to-[#A9C7FF] bg-clip-text text-transparent">
              Definem Excelência
            </span>
          </motion.h2>

          <motion.p
            className="text-gray-600 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Explore nossa coleção de projetos premiados, onde cada peça representa inovação,
            qualidade excepcional e resultados que superam expectativas.
          </motion.p>

          {/* Statistics Cards */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            {[
              { label: "Projetos Completados", value: stats.totalProjects },
              { label: "Categorias", value: stats.totalCategories },
              { label: "Projetos em Destaque", value: stats.featuredProjects },
              { label: "Dias Médios", value: `${stats.avgDuration}d` }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5, scale: 1.02 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
              >
                <div className="text-3xl font-black text-[#FFC107] mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Advanced Filters */}
        <motion.div
          className="bg-white/90 backdrop-blur-md rounded-3xl p-8 mb-12 border border-gray-100 shadow-xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-md mx-auto">
              <input
                type="text"
                placeholder="Buscar projetos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 pl-12 bg-white border border-gray-200 rounded-full focus:outline-none focus:ring-4 focus:ring-[#FFC107]/20 focus:border-[#FFC107] transition-all duration-300 text-gray-700 placeholder-gray-400"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wide">Categoria</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setActiveSubcategory("Todos");
                    setCurrentPage(1);
                  }}
                  className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-gradient-to-r from-[#0D1B3E] to-[#1a237e] text-white shadow-lg"
                      : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:border-[#FFC107]/30"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.0 + index * 0.05, duration: 0.3 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Subcategory Filters */}
          {activeCategory !== "Todos" && (
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-sm font-bold text-gray-700 mb-4 uppercase tracking-wide">Subcategoria</h3>
              <div className="flex flex-wrap justify-center gap-2">
                {subcategories.map((subcategory) => (
                  <button
                    key={subcategory}
                    onClick={() => {
                      setActiveSubcategory(subcategory);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 rounded-lg font-medium text-xs transition-all duration-300 ${
                      activeSubcategory === subcategory
                        ? "bg-[#FFC107] text-[#0D1B3E] shadow-md"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {subcategory}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Sort Options */}
          <div className="flex justify-center items-center gap-4">
            <span className="text-sm font-medium text-gray-600">Ordenar por:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFC107]/20 text-sm"
            >
              <option value="recent">Mais Recente</option>
              <option value="featured">Em Destaque</option>
              <option value="alphabetical">Alfabética</option>
            </select>
          </div>
        </motion.div>

        {/* Results Summary */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <p className="text-gray-600">
            Mostrando {paginatedItems.length} de {filteredAndSearchedItems.length} projetos
            {(activeCategory !== "Todos" || activeSubcategory !== "Todos" || searchTerm) && (
              <button
                onClick={() => {
                  setActiveCategory("Todos");
                  setActiveSubcategory("Todos");
                  setSearchTerm("");
                  setCurrentPage(1);
                }}
                className="ml-2 text-[#FFC107] hover:text-[#0D1B3E] font-medium underline"
              >
                Limpar filtros
              </button>
            )}
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          viewport={{ once: true }}
        >
          <AnimatePresence mode="popLayout">
            {paginatedItems.map((item, index) => (
              <motion.div
                key={`${item.id}-${activeCategory}-${activeSubcategory}`}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 50 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 300
                }}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer bg-white shadow-xl hover:shadow-2xl border border-gray-100 transition-all duration-500 ${
                  item.featured ? "ring-2 ring-[#FFC107]/50" : ""
                }`}
                onClick={() => openModal(item)}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.3, type: "spring", stiffness: 400 }
                }}
              >
                {/* Featured Badge */}
                {item.featured && (
                  <div className="absolute top-4 right-4 z-20 bg-[#FFC107] text-[#0D1B3E] px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    Destaque
                  </div>
                )}

                {/* Image Container */}
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Overlay Effects */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFC107]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-[#FFC107] text-[#0D1B3E] text-xs font-bold rounded-full">
                      {item.category}
                    </span>
                    {item.subcategory && (
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-xs font-medium rounded-full">
                        {item.subcategory}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-[#FFC107] transition-colors duration-300 leading-tight">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-200 mb-3 line-clamp-2">
                    {item.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-300">
                    <span>{item.year}</span>
                    {item.client && <span>{item.client}</span>}
                  </div>
                </div>

                {/* Hover Indicator */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-md rounded-full p-4 border border-white/30">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            className="flex justify-center items-center gap-2 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6 }}
          >
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  currentPage === page
                    ? "bg-[#FFC107] text-[#0D1B3E] shadow-lg"
                    : "bg-white border border-gray-200 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          className="text-center bg-gradient-to-r from-[#0D1B3E] to-[#1a237e] rounded-3xl p-12 text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto para seu próximo projeto?
          </h3>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Vamos transformar sua visão em realidade com qualidade excepcional e prazos cumpridos.
          </p>
          <motion.button
            className="bg-[#FFC107] hover:bg-[#FFD54F] text-[#0D1B3E] font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Solicitar Orçamento
          </motion.button>
        </motion.div>
      </div>

      {/* Enhanced Modal */}
      <AnimatePresence>
        {modal.open && modal.item && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal Content */}
            <motion.div
              className="relative bg-white rounded-3xl overflow-hidden w-full max-w-6xl max-h-[90vh] overflow-y-auto shadow-2xl"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Gallery */}
              <div className="relative aspect-video w-full overflow-hidden bg-gray-900">
                <Image
                  src={modal.item.images?.[modal.currentImageIndex || 0] || modal.item.image}
                  alt={modal.item.title}
                  fill
                  className="object-cover"
                />

                {/* Navigation Arrows */}
                {modal.item.images && modal.item.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all duration-300"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all duration-300"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}

                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="absolute top-6 right-6 w-12 h-12 bg-black/50 hover:bg-black/70 rounded-full flex items-center justify-center text-white transition-all duration-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                {/* Image Indicators */}
                {modal.item.images && modal.item.images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                    {modal.item.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setModal(prev => ({ ...prev, currentImageIndex: index }))}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          index === modal.currentImageIndex ? "bg-white" : "bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-8 lg:p-12">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Main Info */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-4 py-2 bg-[#FFC107] text-[#0D1B3E] text-sm font-bold rounded-full">
                        {modal.item.category}
                      </span>
                      {modal.item.subcategory && (
                        <span className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
                          {modal.item.subcategory}
                        </span>
                      )}
                      {modal.item.featured && (
                        <span className="px-4 py-2 bg-[#0D1B3E] text-white text-sm font-bold rounded-full">
                          Projeto em Destaque
                        </span>
                      )}
                    </div>

                    <h2 className="text-3xl lg:text-4xl font-bold text-[#0D1B3E] mb-4">
                      {modal.item.title}
                    </h2>

                    <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                      {modal.item.description}
                    </p>

                    {/* Challenge & Solution */}
                    {modal.item.challenge && (
                      <div className="mb-6">
                        <h3 className="text-xl font-bold text-[#0D1B3E] mb-3">Desafio</h3>
                        <p className="text-gray-600">{modal.item.challenge}</p>
                      </div>
                    )}

                    {modal.item.solution && (
                      <div className="mb-6">
                        <h3 className="text-xl font-bold text-[#0D1B3E] mb-3">Solução</h3>
                        <p className="text-gray-600">{modal.item.solution}</p>
                      </div>
                    )}

                    {/* Technologies */}
                    {modal.item.technologies && modal.item.technologies.length > 0 && (
                      <div className="mb-6">
                        <h3 className="text-xl font-bold text-[#0D1B3E] mb-3">Tecnologias Utilizadas</h3>
                        <div className="flex flex-wrap gap-2">
                          {modal.item.technologies.map((tech, index) => (
                            <span
                              key={index}
                              className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Sidebar Info */}
                  <div className="space-y-6">
                    {/* Project Details */}
                    <div className="bg-gray-50 rounded-2xl p-6">
                      <h3 className="text-lg font-bold text-[#0D1B3E] mb-4">Detalhes do Projeto</h3>
                      <div className="space-y-3">
                        {modal.item.client && (
                          <div>
                            <span className="text-sm text-gray-500">Cliente</span>
                            <p className="font-medium text-[#0D1B3E]">{modal.item.client}</p>
                          </div>
                        )}
                        <div>
                          <span className="text-sm text-gray-500">Ano</span>
                          <p className="font-medium text-[#0D1B3E]">{modal.item.year}</p>
                        </div>
                        {modal.item.duration && (
                          <div>
                            <span className="text-sm text-gray-500">Duração</span>
                            <p className="font-medium text-[#0D1B3E]">{modal.item.duration}</p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Results */}
                    {modal.item.results && modal.item.results.length > 0 && (
                      <div className="bg-gradient-to-br from-[#FFC107]/10 to-[#A9C7FF]/10 rounded-2xl p-6 border border-[#FFC107]/20">
                        <h3 className="text-lg font-bold text-[#0D1B3E] mb-4">Resultados</h3>
                        <ul className="space-y-2">
                          {modal.item.results.map((result, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <svg className="w-5 h-5 text-[#FFC107] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              <span className="text-sm text-gray-700">{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="space-y-3">
                      <button
                        onClick={closeModal}
                        className="w-full px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-all duration-300"
                      >
                        Fechar
                      </button>
                      <button className="w-full px-6 py-3 bg-gradient-to-r from-[#FFC107] to-[#FFD54F] text-[#0D1B3E] font-bold rounded-xl hover:shadow-lg transition-all duration-300">
                        Solicitar Projeto Similar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}