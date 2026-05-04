"use client";

export default function About() {
  const features = [
    { icon: "pi pi-star-fill", title: "Qualidade Premium", desc: "Equipamentos de última geração e materiais de alta qualidade para resultados excepcionais." },
    { icon: "pi pi-clock", title: "Entregas Pontuais", desc: "Cumprimos rigorosamente os prazos estabelecidos para cada projeto." },
    { icon: "pi pi-users", title: "Equipa Especializada", desc: "Profissionais experientes e dedicados à excelência em cada detalhe." },
    { icon: "pi pi-refresh", title: "Sustentabilidade", desc: "Compromisso com práticas ecológicas e materiais sustentáveis." },
  ];

  return (
    <section id="sobre" className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFC107]/10 rounded-full mb-6">
              <span className="text-[#0D1B3E] font-semibold text-sm">Sobre Nós</span>
            </div>

            <h2 className="heading-section mb-6">
              Tradição e Inovação para um resultado<br />
              verdadeiramente profissional.
            </h2>

            <p className="text-[#0A0F34] text-lg leading-relaxed mb-6">
              Na F.IMA, juntamos arte e processo industrial para produzir embalagens, catálogos e materiais promocionais com acabamento rigoroso e imagem de marca consistente.
            </p>

            <p className="text-[#0A0F34] text-lg leading-relaxed mb-10">
              Com equipamento avançado e controlo de cor completo, apoiamos projetos desde a prova técnica até a entrega final, com transparência e comunicação direta.
            </p>

            <div className="grid grid-cols-2 gap-5 mb-10">
              <div className="flex items-center gap-4 bg-gradient-to-br from-[#0D1B3E]/5 to-[#0D1B3E]/10 p-5 rounded-2xl">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFC107] to-[#FFB300] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-[#0D1B3E] font-black text-2xl">20+</span>
                </div>
                <div>
                  <p className="text-[#0D1B3E] font-bold">Anos</p>
                  <p className="text-gray-500 text-sm">Experiência</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-gradient-to-br from-[#0D1B3E]/5 to-[#0D1B3E]/10 p-5 rounded-2xl">
                <div className="w-16 h-16 bg-gradient-to-br from-[#FFC107] to-[#FFB300] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <span className="text-[#0D1B3E] font-black text-2xl">5K</span>
                </div>
                <div>
                  <p className="text-[#0D1B3E] font-bold">Projetos</p>
                  <p className="text-gray-500 text-sm">Realizados</p>
                </div>
              </div>
            </div>

            <a href="#contacto" className="inline-flex items-center gap-3 text-[#0D1B3E] font-bold hover:text-[#FFC107] transition-all group">
              <span>Fale com o nosso gestor de projeto</span>
              <i className="pi pi-arrow-right transform group-hover:translate-x-2 transition-transform" />
            </a>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#FFC107]/20 to-transparent rounded-3xl blur-xl" />
            <div className="relative bg-gradient-to-br from-[#0D1B3E] to-[#1E3A5F] rounded-3xl p-8 shadow-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {features.map((feature, i) => (
                  <div key={i} className="bg-white/10 hover:bg-white/15 backdrop-blur-sm rounded-2xl p-6 transition-all duration-300 hover:scale-105 group">
                    <div className="w-12 h-12 bg-[#FFC107]/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#FFC107]/30 transition-colors">
                      <i className={`pi ${feature.icon} text-[#FFC107] text-xl`} />
                    </div>
                    <h3 className="text-white font-bold text-base mb-2">{feature.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
