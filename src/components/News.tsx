"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";

interface NewsItem {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  sortDate: string;
  image: string;
  readTime: string;
  featured: boolean;
  content: string[];
  highlights: string[];
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "Linha de produção ágil foca em acabamentos premium",
    category: "Produção",
    excerpt: "Novos workflows internos reduzem prazos e garantem consistência de cor em cada tiragem.",
    date: "20 de Abril, 2026",
    sortDate: "2026-04-20",
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
    readTime: "3 min",
    featured: true,
    content: [
      "A nova linha de produção combina velocidade e precisão sem comprometer o acabamento final. Cada etapa é monitorada por sensores e verificações de cor que garantem uniformidade em grandes volumes.",
      "A introdução de workflows automatizados permitiu reduzir o lead time em 18% enquanto mantemos os mais altos padrões de qualidade para embalagens e materiais de comunicação.",
      "Este modelo está preparado para suportar escalabilidade e aumentar a capacidade sem perda de controle técnico.",
    ],
    highlights: [
      "Fluxo de trabalho otimizado para tiragens rápidas",
      "Controle de cor automático em tempo real",
      "Acabamento premium alinhado a prazos curtos",
    ],
  },
  {
    id: 2,
    title: "Embalagens de luxo ganham destaque em campanhas corporativas",
    category: "Design",
    excerpt: "Cases recentes mostram como acabamento texturizado eleva a perceção premium das marcas.",
    date: "12 de Maio, 2026",
    sortDate: "2026-05-12",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    readTime: "4 min",
    featured: false,
    content: [
      "A aplicação de texturas sofisticadas e efeitos especiais permitiu a criação de embalagens com impacto visual e tátil superiores. Esses elementos são produzidos com equipamentos de última geração que respeitam tolerâncias estritas.",
      "O foco de design integra posicionamento de marca, cores corporativas e usabilidade, resultando em embalagens que se destacam nas prateleiras e reforçam o discurso premium.",
    ],
    highlights: [
      "Textura e relevo com acabamento elegante",
      "Combinação de imagem premium e funcionalidade",
      "Produção compatível com grandes volumes corporativos",
    ],
  },
  {
    id: 3,
    title: "Sustentabilidade e velocidade: o novo padrão gráfico",
    category: "Inovação",
    excerpt: "Materiais eco-friendly e logística otimizada convergem para entregas mais rápidas e alinhadas com tendências globais.",
    date: "28 de Abril, 2026",
    sortDate: "2026-04-28",
    image: "https://images.unsplash.com/photo-1498079022511-d15614cb1c02?auto=format&fit=crop&w=1200&q=80",
    readTime: "5 min",
    featured: false,
    content: [
      "A integração de materiais sustentáveis é acompanhada por auditorias contínuas que comprovam a eficiência ambiental e o desempenho técnico. Com isso, mantemos prazos de entrega competitivos sem sacrificar a qualidade.",
      "O investimento em logística e planejamento de produção reduz desperdício e garante disponibilidade rápida para campanhas que exigem agilidade.",
    ],
    highlights: [
      "Materiais eco-friendly testados para uso premium",
      "Logística ágil para demandas de curto prazo",
      "Processos alinhados a certificações sustentáveis",
    ],
  },
  {
    id: 4,
    title: "Tecnologia UV revolucionando acabamentos especiais",
    category: "Tecnologia",
    excerpt: "Processos UV de cura rápida garantem durabilidade superior e acabamentos brilhantes em materiais diversos.",
    date: "15 de Maio, 2026",
    sortDate: "2026-05-15",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    readTime: "6 min",
    featured: false,
    content: [
      "A cura UV permite um acabamento mais resistente e cores mais vibrantes em superfícies variadas, de cartões a embalagens especiais. A tecnologia garante prazos mais curtos e resultados consistentes.",
      "Estamos ampliando a oferta de acabamentos especiais com camadas texturizadas, vernizes seletivos e efeitos brilhantes que valorizam a percepção da marca.",
    ],
    highlights: [
      "Acabamentos rápidos com cura UV",
      "Resultado mais durável e visualmente impactante",
      "Compatível com exigências corporativas premium",
    ],
  },
  {
    id: 5,
    title: "Parceria estratégica com fornecedores europeus",
    category: "Negócios",
    excerpt: "Nova aliança garante acesso direto a matérias-primas premium e reduz dependências logísticas.",
    date: "8 de Maio, 2026",
    sortDate: "2026-05-08",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
    readTime: "4 min",
    featured: false,
    content: [
      "A parceria amplia a nossa cadeia de suprimentos e garante materiais exclusivos com acabamento superior, sem aumentar os prazos de produção.",
      "Essa aliança fortalece a capacidade de resposta e permite customizações em escala para projetos de grande porte.",
    ],
    highlights: [
      "Acesso a matérias-primas premium",
      "Maior previsibilidade de entrega",
      "Suporte a projetos de alto volume",
    ],
  },
  {
    id: 6,
    title: "Certificações ISO elevam padrões de qualidade",
    category: "Qualidade",
    excerpt: "Novas certificações garantem conformidade internacional e confiança dos clientes corporativos.",
    date: "22 de Abril, 2026",
    sortDate: "2026-04-22",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
    readTime: "3 min",
    featured: false,
    content: [
      "A obtenção de certificações melhora a transparência e consolida a nossa reputação junto a clientes que exigem processos auditáveis e fiáveis.",
      "Os protocolos de qualidade foram atualizados para garantir consistência desde a pré-impressão até a expedição final.",
    ],
    highlights: [
      "Processos auditáveis e certificados",
      "Maior confiança para clientes corporativos",
      "Qualidade controlada em todas as etapas",
    ],
  },
  {
    id: 7,
    title: "Inteligência artificial otimiza controle de cores",
    category: "Tecnologia",
    excerpt: "Sistema de IA analisa e corrige variações cromáticas em tempo real durante produção.",
    date: "5 de Maio, 2026",
    sortDate: "2026-05-05",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80",
    readTime: "7 min",
    featured: false,
    content: [
      "A IA detecta desvios de cor imediatamente e ajusta parâmetros de impressão automaticamente, reduzindo retrabalhos e desperdício.",
      "Isso garante entregas mais assertivas e refina a consistência cromática em diferentes substratos.",
    ],
    highlights: [
      "Correção de cor inteligente em tempo real",
      "Menor desperdício e maior eficiência",
      "Rigor técnico sem perda de velocidade",
    ],
  },
  {
    id: 8,
    title: "Expansão da capacidade de produção em 40%",
    category: "Negócios",
    excerpt: "Investimentos em equipamentos modernos aumentam eficiência e reduzem lead times significativamente.",
    date: "18 de Abril, 2026",
    sortDate: "2026-04-18",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    readTime: "5 min",
    featured: false,
    content: [
      "A aquisição de novas linhas de produção amplia a capacidade sem comprometer a qualidade entregando mais ordens com rapidez e precisão.",
      "Esse investimento permite atender grandes clientes com requisitos rigorosos e volumes elevados de forma confiável.",
    ],
    highlights: [
      "Capacidade expandida em 40%",
      "Respostas mais rápidas a grandes pedidos",
      "Operação preparada para crescimento sustentável",
    ],
  },
];

const categories = ["Todas", "Produção", "Design", "Inovação", "Tecnologia", "Negócios", "Qualidade"];

export default function News() {
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [visibleCount, setVisibleCount] = useState(6);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("date");
  const [selectedArticle, setSelectedArticle] = useState<NewsItem | null>(null);

  const openArticleDetail = (article: NewsItem) => setSelectedArticle(article);
  const closeArticleDetail = () => setSelectedArticle(null);

  const filteredAndSortedNews = useMemo(() => {
    let filtered = newsItems.filter(item => {
      const matchesCategory = activeCategory === "Todas" || item.category === activeCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    filtered.sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.sortDate).getTime() - new Date(a.sortDate).getTime();
      }
      return a.title.localeCompare(b.title);
    });

    return filtered;
  }, [activeCategory, searchTerm, sortBy]);

  const featuredNews = filteredAndSortedNews.filter(item => item.featured);
  const regularNews = filteredAndSortedNews.filter(item => !item.featured);
  const visibleNews = regularNews.slice(0, visibleCount);
  const hasMore = regularNews.length > visibleCount;

  const loadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  return (
    <section id="noticias" className="relative overflow-hidden bg-[#050A1D] text-white py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,193,7,0.14),_transparent_26%),radial-gradient(circle_at_bottom_left,_rgba(169,199,255,0.1),_transparent_18%)]" />
      <div className="relative container-custom">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 border border-white/10 mb-4">
              <span className="text-[#FFC107] text-xs uppercase tracking-[0.35em] font-semibold">Notícias</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
              Insights estratégicos e novidades que movem o universo gráfico.
            </h2>
            <p className="mt-5 text-gray-300 text-lg leading-relaxed">
              Conteúdos selecionados para gestores de marca, designers e operações que exigem precisão, velocidade e imagem corporativa impecável.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC107]/20 bg-[#FFC107]/10 px-4 py-3 text-sm font-semibold text-[#FFC107]">
              {filteredAndSortedNews.length} artigos
            </span>
            <Link href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white transition-all duration-300 hover:border-[#FFC107]/40 hover:bg-white/10">
              Newsletter
            </Link>
          </div>
        </div>

        {/* Controls */}
        <div className="mb-12 space-y-6">
          {/* Search and Sort */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Buscar notícias..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-[#FFC107]/50 focus:ring-2 focus:ring-[#FFC107]/20 transition-all duration-300"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#FFC107]/50 focus:ring-2 focus:ring-[#FFC107]/20 transition-all duration-300"
              >
                <option value="date">Mais recentes</option>
                <option value="title">Ordem alfabética</option>
              </select>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#FFC107] text-[#0D1B3E] shadow-lg shadow-[#FFC107]/30"
                    : "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-[#FFC107]/30"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Featured News */}
        {featuredNews.length > 0 && (
          <motion.button
            type="button"
            onClick={() => openArticleDetail(featuredNews[0])}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-12 group relative rounded-[2rem] overflow-hidden border border-white/10 bg-[#0E1832]/80 shadow-2xl text-left"
          >
            <div className="relative h-[420px] md:h-[460px] lg:h-[520px]">
              <Image
                src={featuredNews[0].image}
                alt={featuredNews[0].title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050A1D]/95 via-[#050A1D]/20 to-transparent" />
              <div className="absolute top-6 left-6">
                <span className="inline-flex items-center rounded-full bg-[#FFC107] text-[#0D1B3E] px-4 py-2 text-xs uppercase tracking-[0.35em] font-bold">
                  Destaque
                </span>
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 p-10 backdrop-blur-xl bg-black/20">
              <span className="inline-flex items-center rounded-full bg-[#FFC107]/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-[#FFC107] font-semibold mb-4">
                {featuredNews[0].category}
              </span>
              <h3 className="text-3xl sm:text-4xl font-black leading-tight mb-4">{featuredNews[0].title}</h3>
              <p className="max-w-2xl text-gray-200 leading-relaxed mb-6">{featuredNews[0].excerpt}</p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300">
                <span>{featuredNews[0].date}</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span>{featuredNews[0].readTime} de leitura</span>
                <span className="h-1 w-1 rounded-full bg-white/30" />
                <span className="uppercase tracking-[0.3em] text-[#FFC107] font-semibold">Leitura recomendada</span>
              </div>
            </div>
          </motion.button>
        )}

        {/* News Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${searchTerm}-${sortBy}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleNews.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onClick={() => openArticleDetail(item)}
                role="button"
                tabIndex={0}
                className="group cursor-pointer overflow-hidden rounded-[2rem] border border-white/10 bg-[#0D1B34]/80 shadow-2xl hover:shadow-[0_25px_50px_-20px_rgba(0,0,0,0.9)] transition-all duration-500 hover:-translate-y-2"
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050A1D]/95 via-[#050A1D]/0 to-transparent" />
                  <span className="absolute left-6 top-6 rounded-full bg-[#FFC107]/10 px-3 py-2 text-xs uppercase tracking-[0.3em] text-[#FFC107] font-semibold">
                    {item.category}
                  </span>
                  <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-gray-400 mb-4">
                    <span>{item.date}</span>
                    <span className="text-[#FFC107]">{item.readTime}</span>
                  </div>
                  <h3 className="font-black text-xl text-white mb-3 leading-tight line-clamp-2">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed mb-6 line-clamp-3">{item.excerpt}</p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openArticleDetail(item);
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#FFC107] transition-all duration-300 hover:text-white"
                  >
                    Leia mais
                    <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load More Button */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12"
          >
            <motion.button
              onClick={loadMore}
              className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl text-white font-semibold hover:bg-white/10 hover:border-[#FFC107]/30 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Carregar mais artigos
            </motion.button>
          </motion.div>
        )}

        {/* Modal detail view */}
        <AnimatePresence>
          {selectedArticle && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#07101F] shadow-2xl"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 40, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="relative h-72 sm:h-96">
                  <Image
                    src={selectedArticle.image}
                    alt={selectedArticle.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050A1D]/95 via-[#050A1D]/50 to-transparent" />
                  <button
                    type="button"
                    onClick={closeArticleDetail}
                    className="absolute right-6 top-6 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/50 text-white transition-all duration-300 hover:bg-white/10"
                  >
                    <span className="text-xl leading-none">×</span>
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-10 text-white">
                    <span className="inline-flex items-center rounded-full bg-[#FFC107]/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-[#FFC107] font-semibold mb-4">
                      {selectedArticle.category}
                    </span>
                    <h3 className="text-4xl font-black leading-tight mb-4">{selectedArticle.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                      <span>{selectedArticle.date}</span>
                      <span className="h-1 w-1 rounded-full bg-white/30" />
                      <span>{selectedArticle.readTime} de leitura</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-8 px-8 py-10 sm:px-12 sm:py-12">
                  <div className="grid gap-6 lg:grid-cols-[2.2fr_1fr]">
                    <div className="space-y-6 text-gray-200">
                      {selectedArticle.content.map((paragraph, index) => (
                        <p key={index} className="text-base leading-relaxed">{paragraph}</p>
                      ))}
                    </div>
                    <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
                      <div className="text-xs uppercase tracking-[0.35em] text-[#FFC107] font-semibold mb-4">Destaques</div>
                      <ul className="space-y-3 text-gray-300">
                        {selectedArticle.highlights.map((highlight, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <span className="mt-1 h-2 w-2 rounded-full bg-[#FFC107]" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
                    <div>
                      <p className="text-sm uppercase tracking-[0.35em] text-gray-400">Resumo rápido</p>
                      <p className="mt-2 text-sm text-gray-300">Clique fora do modal ou no botão fechar para voltar à lista.</p>
                    </div>
                    <button
                      type="button"
                      onClick={closeArticleDetail}
                      className="inline-flex items-center justify-center rounded-full bg-[#FFC107] px-8 py-4 text-sm font-semibold text-[#0D1B3E] transition-all duration-300 hover:bg-[#FFD54F]"
                    >
                      Fechar detalhe
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {filteredAndSortedNews.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-2">Nenhuma notícia encontrada</h3>
            <p className="text-gray-400">Tente ajustar os filtros ou termos de busca.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
