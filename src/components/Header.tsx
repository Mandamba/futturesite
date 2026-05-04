"use client";

import Logo from "./Logo";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    // Scroll spy to highlight active section
    const ids = ["inicio", "diferenciais", "sobre", "processo", "servicos", "portfolio", "testemunhos", "contacto"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.5 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const links = [
    { href: "#inicio", label: "Início" },
    { href: "#diferenciais", label: "Diferenciais" },
    { href: "#sobre", label: "Sobre" },
    { href: "#processo", label: "Processo" },
    { href: "#servicos", label: "Serviços" },
    { href: "#portfolio", label: "Portfólio" },
    { href: "#testemunhos", label: "Testemunhos" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--brand-blue-500)] shadow-2xl py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Logo size={72} />

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => {
              const id = link.href.replace('#','');
              const isActive = active === id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 font-medium text-sm rounded-lg transition-all duration-300 ${isActive ? 'text-[#FFC107] bg-white/5' : 'text-white/80 hover:text-[#FFC107] hover:bg-white/5'}`}
                >
                  {link.label}
                  {isActive && <span className="sr-only">(atual)</span>}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link href="#contacto">
              <button className="bg-[#FFC107] hover:bg-[#FFD54F] text-[var(--brand-blue-500)] font-bold px-6 py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5">
                Orçamento Grátis
              </button>
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Menu"
          >
            <i className={`pi ${mobileOpen ? "pi-times" : "pi-bars"} text-xl`} />
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-white/10 animate-fade-in-up bg-[var(--brand-blue-500)]">
            <nav className="flex flex-col gap-1">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-white hover:text-[#FFC107] hover:bg-white/10 rounded-lg transition-all font-medium"
                >
                  {link.label}
                </Link>
              ))}
              <Link href="#contacto" onClick={() => setMobileOpen(false)}>
                <button className="mt-3 w-full bg-[#FFC107] hover:bg-[#FFD54F] text-[var(--brand-blue-500)] font-bold px-6 py-3 rounded-xl transition-all">
                  Orçamento Grátis
                </button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
