"use client";

import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B3E] via-[#162D50] to-[#0D1B3E]" />
      <div className="absolute inset-0 pattern-grid" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFC107]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#FFC107]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFC107]/10 border border-[#FFC107]/20 rounded-full mb-8">
          <span className="w-2 h-2 bg-[#FFC107] rounded-full animate-pulse" />
          <span className="text-[#FFC107] font-semibold text-sm">Orçamento 100% Gratuito</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
          Pronto para Transformar as Suas{" "}
          <span className="text-[#FFC107]">Ideias</span>?
        </h2>
        <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
          Solicite já o seu orçamento gratuito e descubra como podemos ajudar 
          a sua empresa a destacar-se.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="#contacto">
            <button className="btn-primary text-lg">
              <i className="pi pi-send mr-2" />
              Pedir Orçamento Grátis
            </button>
          </Link>
          <a href="tel:+351210000000">
            <button className="btn-secondary text-lg">
              <i className="pi pi-phone mr-2" />
              Ligar Agora
            </button>
          </a>
        </div>
      </div>
    </section>
  );
}
