"use client";

import { useState, useRef } from "react";
import { Toast } from "primereact/toast";

export default function Contact() {
  const toast = useRef<Toast>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const services = [
    { label: "Selecione um serviço", value: "" },
    { label: "Impressão Offset", value: "offset" },
    { label: "Impressão Digital", value: "digital" },
    { label: "Design Gráfico", value: "design" },
    { label: "Packaging", value: "packaging" },
    { label: "Comunicação Visual", value: "comunicacao" },
    { label: "Editorial", value: "editorial" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.current?.show({ severity: "success", summary: "Mensagem Enviada", detail: "Entraremos em contacto brevemente!", life: 4000 });
    setForm({ name: "", email: "", phone: "", service: "", message: "" });
  };

  const info = [
    { icon: "pi-map-marker", title: "Morada", lines: ["Rua da Indústria, 123", "1000-001 Lisboa, Portugal"] },
    { icon: "pi-phone", title: "Telefone", lines: ["+351 210 000 000", "+351 910 000 000"] },
    { icon: "pi-envelope", title: "Email", lines: ["info@fima-artesgraficas.pt", "orcamentos@fima-artesgraficas.pt"] },
    { icon: "pi-clock", title: "Horário", lines: ["Seg - Sex: 08:00 - 18:00", "Sábado: 09:00 - 13:00"] },
  ];

  return (
    <section id="contacto" className="section-padding bg-white">
      <Toast ref={toast} />
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFC107]/10 rounded-full mb-6">
            <span className="text-[#0D1B3E] font-semibold text-sm">Contacte-nos</span>
          </div>
          <h2 className="heading-section mb-6">
            Solicite o Seu{" "}
            <span className="text-[#FFC107]">Orçamento Grátis</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Preencha o formulário e a nossa equipa entrará em contacto consigo em 24 horas.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2 space-y-8">
            {info.map((item, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="w-14 h-14 bg-[#0D1B3E] rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#FFC107] transition-colors duration-300 shadow-lg">
                  <i className={`pi ${item.icon} text-[#FFC107] group-hover:text-[#0D1B3E] transition-colors text-xl`} />
                </div>
                <div>
                  <h4 className="text-[#0D1B3E] font-bold mb-1">{item.title}</h4>
                  {item.lines.map((line, li) => (
                    <p key={li} className="text-gray-500 text-sm">{line}</p>
                  ))}
                </div>
              </div>
            ))}

            <div className="pt-6 border-t border-gray-200">
              <h4 className="text-[#0D1B3E] font-bold mb-4">Siga-nos</h4>
              <div className="flex gap-3">
                {["pi-facebook", "pi-instagram", "pi-linkedin", "pi-youtube"].map((icon) => (
                  <a key={icon} href="#" className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-[#FFC107] hover:text-[#0D1B3E] transition-all duration-300 text-[#0D1B3E] shadow-sm">
                    <i className={`pi ${icon}`} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-[#0D1B3E] font-semibold mb-2 text-sm">Nome Completo *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-4 rounded-xl border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all bg-white"
                    placeholder="O seu nome"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[#0D1B3E] font-semibold mb-2 text-sm">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full px-4 py-4 rounded-xl border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all bg-white"
                    placeholder="email@exemplo.pt"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-[#0D1B3E] font-semibold mb-2 text-sm">Telefone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-4 rounded-xl border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all bg-white"
                    placeholder="+351 000 000 000"
                  />
                </div>
                <div>
                  <label className="block text-[#0D1B3E] font-semibold mb-2 text-sm">Serviço</label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full px-4 py-4 rounded-xl border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all bg-white appearance-none cursor-pointer"
                  >
                    {services.map((s) => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-[#0D1B3E] font-semibold mb-2 text-sm">Mensagem *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-4 rounded-xl border border-gray-300 focus:border-[#FFC107] focus:ring-2 focus:ring-[#FFC107]/20 outline-none transition-all bg-white resize-none"
                  rows={5}
                  placeholder="Descreva o seu projeto ou pedido..."
                  required
                />
              </div>

              <button type="submit" className="btn-dark w-full text-lg py-4">
                <i className="pi pi-send mr-2" />
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
