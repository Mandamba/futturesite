"use client";

import React, { useState } from "react";

const services = [
  { icon: "pi pi-print", title: "Impressão Offset", desc: "Impressão de alta qualidade para grandes tiragens com cores precisas e acabamento profissional.", features: ["Grandes tiragens", "Cores fiéis", "Custo competitivo", "Acabamentos premium"], accent: true },
  { icon: "pi pi-desktop", title: "Impressão Digital", desc: "Solução ideal para pequenas e médias tiragens com rapidez e qualidade excepcional.", features: ["Tiragens curtas", "Entrega rápida", "Personalização", "Data variável"] },
  { icon: "pi pi-palette", title: "Design Gráfico", desc: "Criação de identidade visual, logotipos, materiais promocionais e muito mais.", features: ["Identidade visual", "Logotipos", "Materiais promocionais", "Design editorial"], accent: true },
  { icon: "pi pi-box", title: "Packaging", desc: "Embalagens personalizadas que destacam o seu produto e reforçam a sua marca.", features: ["Embalagens custom", "Design estrutural", "Materiais diversos", "Prototipagem"] },
  { icon: "pi pi-image", title: "Comunicação Visual", desc: "Banners, sinalização, displays e todos os materiais para comunicação visual.", features: ["Banners e lonas", "Sinalização", "Displays", "Vinil adesivo"], accent: true },
  { icon: "pi pi-book", title: "Editorial", desc: "Revistas, catálogos, livros e publicações com acabamento de excelência.", features: ["Revistas", "Catálogos", "Livros", "Brochuras"] },
];

export default function Services() {
  const [tiltIndex, setTiltIndex] = useState<number | null>(null);

  const TiltCard: React.FC<{ service: typeof services[0] }>= ({ service }) => {
    const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
    const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const t = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - t.left;
      const y = e.clientY - t.top;
      const rx = ((y - t.height / 2) / t.height) * -8;
      const ry = ((x - t.width / 2) / t.width) * 8;
      setTilt({ rx, ry });
    };
    const reset = () => setTilt({ rx: 0, ry: 0 });
    const transform = `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`;
    return (
      <div className="card bg-white/95" onMouseMove={handleMove} onMouseLeave={reset} style={{ transform }}>
        <div className={`h-2 ${service.accent ? 'bg-gradient-to-r from-[#FFC107] to-[#FFB300]' : 'bg-gradient-to-r from-[#0D1B3E] to-[#1E3A5F]'}`} />
        <div className="p-8">
          <div className={`w-16 h-16 rounded-2xl mb-6 flex items-center justify-center ${service.accent ? 'bg-gradient-to-br from-[#0D1B3E] to-[#1E3A5F]' : 'bg-gradient-to-br from-[#FFC107] to-[#FFB300]' }`}>
            <i className={`pi ${service.icon} text-xl ${service.accent ? 'text-[#FFC107]' : 'text-[#0D1B3E]'}`} />
          </div>
          <h3 className="text-xl font-bold text-[#0D1B3E] mb-2">{service.title}</h3>
          <p className="text-gray-600 mb-4 text-sm">{service.desc}</p>
          <ul className="space-y-2 mb-4 text-sm text-gray-600">
            {service.features.map((f, idx) => (
              <li key={idx} className="flex items-center gap-2"><span className="text-[#FFC107]">✓</span> {f}</li>
            ))}
          </ul>
          <a href="#contacto" className="inline-flex items-center gap-2 text-[#0D1B3E] font-bold hover:text-[#FFC107] transition-colors">
            Solicitar orçamento
            <span>↗</span>
          </a>
        </div>
      </div>
    );
  };

  return (
    <section id="servicos" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFC107]/10 rounded-full mb-6">
            <span className="text-[#0D1B3E] font-semibold text-sm">Os Nossos Serviços</span>
          </div>
          <h2 className="heading-section mb-6">Soluções Completas para a <span className="text-[#FFC107]">Sua Empresa</span></h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">Oferecemos uma gama completa de serviços de impressão e design gráfico, adaptados às necessidades específicas de cada cliente.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => <TiltCard key={i} service={s} />)}
        </div>
      </div>
    </section>
  );
}
