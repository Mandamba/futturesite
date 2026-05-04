"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    "Impressão Offset",
    "Impressão Digital",
    "Design Gráfico",
    "Packaging",
    "Comunicação Visual",
    "Acabamentos",
  ];

  const quickLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre Nós" },
    { href: "#servicos", label: "Serviços" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#contacto", label: "Contacto" },
  ];

  const contact = [
    { icon: "pi-map-marker", label: "Localização", value: "Rua da Indústria, 123, Lisboa" },
    { icon: "pi-phone", label: "Telefone", value: "+351 210 000 000" },
    { icon: "pi-envelope", label: "Email", value: "info@fima-artesgraficas.pt" },
    { icon: "pi-clock", label: "Horário", value: "Seg - Sex: 08:00 - 18:00" },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#060E1F] text-white">
      <div className="pointer-events-none absolute -right-24 top-10 h-56 w-56 rounded-full bg-[#FFC107]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-10 h-56 w-56 rounded-full bg-[#0D1B3E]/15 blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 py-20">
        <div className="grid gap-10 xl:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFC107]/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#FFC107]">
              F.IMA Artes Gráficas
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Footer leve, moderno e com navegação prática.
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-slate-300">
              Um rodapé que equilibra estilo e usabilidade, com foco em contato rápido, links e informação de serviço sem sobrecarregar o visual.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-[0.7rem] uppercase tracking-[0.32em] text-slate-400">Experiência</p>
                <p className="mt-2 text-lg font-semibold text-white">20+ anos de mercado</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-4">
                <p className="text-[0.7rem] uppercase tracking-[0.32em] text-slate-400">Confiança</p>
                <p className="mt-2 text-lg font-semibold text-white">+500 clientes satisfeitos</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <i className="pi pi-list text-[#FFC107] text-lg" />
              <h4 className="text-base font-semibold uppercase tracking-[0.2em] text-[#FFC107]">Links úteis</h4>
            </div>
            <ul className="space-y-3 text-sm text-slate-300">
              {quickLinks.map((link) => (
                <li key={link.href} className="flex items-center gap-2 transition hover:text-white">
                  <i className="pi pi-chevron-right text-sm text-[#FFC107]" />
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 pt-6 border-t border-white/10">
              <i className="pi pi-briefcase text-[#FFC107] text-lg" />
              <h4 className="text-base font-semibold uppercase tracking-[0.2em] text-[#FFC107]">Serviços</h4>
            </div>
            <ul className="space-y-3 text-sm text-slate-300">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-2 transition hover:text-white">
                  <i className="pi pi-chevron-right text-sm text-[#FFC107]" />
                  <Link href="#servicos">{service}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <i className="pi pi-envelope text-[#FFC107] text-lg" />
              <h4 className="text-base font-semibold uppercase tracking-[0.2em] text-[#FFC107]">Contacto</h4>
            </div>
            <div className="space-y-4 text-sm text-slate-300">
              {contact.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-[#FFC107] shadow-sm">
                    <i className={`pi ${item.icon}`} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{item.label}</p>
                    <p>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10">
              <h4 className="text-base font-semibold uppercase tracking-[0.2em] text-[#FFC107]">Redes sociais</h4>
              <div className="mt-4 flex flex-wrap gap-3">
                {[
                  { icon: "pi-facebook", label: "Facebook" },
                  { icon: "pi-instagram", label: "Instagram" },
                  { icon: "pi-linkedin", label: "LinkedIn" },
                  { icon: "pi-youtube", label: "YouTube" },
                ].map((social) => (
                  <Link
                    key={social.label}
                    href="#"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-[#FFC107] hover:bg-[#FFC107]/10 hover:text-white"
                  >
                    <i className={`pi ${social.icon}`} />
                    {social.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#040A17] py-6">
        <div className="container mx-auto px-4 md:px-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1 text-slate-400">
            <p className="text-sm">© {currentYear} F.IMA Artes Gráficas. Todos os direitos reservados.</p>
            <p className="text-sm text-slate-500">Footer moderno com navegação, contato e presença visual suave.</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
            <Link href="#" className="transition hover:text-[#FFC107]">Política de Privacidade</Link>
            <span className="text-slate-600">|</span>
            <Link href="#" className="transition hover:text-[#FFC107]">Termos de Utilização</Link>
            <span className="text-slate-600">|</span>
            <Link href="#contacto" className="transition hover:text-[#FFC107]">Fale com a equipa</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
