import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { waLink } from "../data/brand";

const SERVICE_OPTIONS = [
  "Página Web",
  "Landing Page",
  "Sistema Local / ERP",
  "App Móvil",
  "Integración de IA",
  "Mantenimiento",
  "Soporte 24/7",
  "Otro",
];

const BUDGET_OPTIONS = [
  "Menos de Gs. 3.000.000",
  "Gs. 3.000.000 — 8.000.000",
  "Gs. 8.000.000 — 20.000.000",
  "Más de Gs. 20.000.000",
  "Necesito orientación",
];

export default function Quote() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    service: "",
    budget: "",
    message: "",
  });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.service.trim()) {
      toast.error("Necesitamos al menos tu nombre y el servicio que buscás.");
      return;
    }
    const msg = [
      `Hola Tekoha Systems, quiero solicitar un presupuesto.`,
      ``,
      `• Nombre: ${form.name}`,
      form.company ? `• Empresa: ${form.company}` : null,
      `• Servicio: ${form.service}`,
      form.budget ? `• Presupuesto estimado: ${form.budget}` : null,
      form.message ? `• Detalles: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    toast.success("Abriendo WhatsApp con tu mensaje...");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="presupuesto"
      data-testid="quote-section"
      className="tk-section-fade bg-[#0A0A0A] text-white py-24 md:py-32 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 w-[600px] h-[600px] rounded-full border border-white/5"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 w-[400px] h-[400px] rounded-full border border-white/5"
      />

      <div className="tk-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left intro */}
          <div className="lg:col-span-5 tk-reveal">
            <span className="tk-eyebrow text-white/50">
              <span className="inline-block w-8 h-px bg-white/30 align-middle mr-3" />
              Presupuesto
            </span>
            <h2 className="mt-8 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1] tracking-tight font-light">
              Contanos qué necesitás.
              <br />
              <span className="italic font-extralight text-white/50">
                Te respondemos hoy.
              </span>
            </h2>
            <p className="mt-8 font-body text-white/60 text-base md:text-lg leading-relaxed">
              Completá el formulario y al enviarlo se abre WhatsApp con tu
              mensaje listo para enviar. Sin formularios eternos, sin
              intermediarios.
            </p>

            <div className="mt-12 space-y-5 border-t border-white/10 pt-8">
              {[
                ["Respuesta", "En menos de 24 hs hábiles"],
                ["Reunión inicial", "Gratuita, sin compromiso"],
                ["Cotización", "Detallada por entregables"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between items-baseline gap-4 text-sm">
                  <span className="text-white/50 tracking-wide uppercase text-xs">
                    {k}
                  </span>
                  <span className="text-white font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            data-testid="quote-form"
            className="lg:col-span-7 tk-reveal"
            style={{ transitionDelay: "150ms" }}
          >
            <div className="bg-white text-neutral-900 p-6 md:p-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field
                  label="Nombre *"
                  testid="quote-input-name"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Tu nombre"
                />
                <Field
                  label="Empresa"
                  testid="quote-input-company"
                  value={form.company}
                  onChange={set("company")}
                  placeholder="Opcional"
                />
                <Select
                  label="Servicio *"
                  testid="quote-select-service"
                  value={form.service}
                  onChange={set("service")}
                  options={SERVICE_OPTIONS}
                  placeholder="Elegí un servicio"
                />
                <Select
                  label="Presupuesto estimado"
                  testid="quote-select-budget"
                  value={form.budget}
                  onChange={set("budget")}
                  options={BUDGET_OPTIONS}
                  placeholder="Elegí un rango"
                />
              </div>

              <div className="mt-5">
                <label className="block text-xs tracking-wider uppercase text-neutral-500 mb-2">
                  Detalles del proyecto
                </label>
                <textarea
                  value={form.message}
                  onChange={set("message")}
                  data-testid="quote-input-message"
                  rows={5}
                  placeholder="Contanos brevemente qué tenés en mente..."
                  className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-neutral-900 transition-colors resize-none"
                />
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-6 border-t border-neutral-200">
                <p className="text-xs text-neutral-500">
                  Al enviar abriremos WhatsApp con tu mensaje listo.
                </p>
                <button
                  type="submit"
                  data-testid="quote-submit-button"
                  className="tk-btn-primary tk-on-light"
                >
                  Enviar por WhatsApp
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, placeholder, testid }) {
  return (
    <div>
      <label className="block text-xs tracking-wider uppercase text-neutral-500 mb-2">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        data-testid={testid}
        className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-neutral-900 transition-colors"
      />
    </div>
  );
}

function Select({ label, value, onChange, options, placeholder, testid }) {
  return (
    <div>
      <label className="block text-xs tracking-wider uppercase text-neutral-500 mb-2">
        {label}
      </label>
      <select
        value={value}
        onChange={onChange}
        data-testid={testid}
        className="w-full bg-white border border-neutral-300 px-4 py-3 text-sm focus:outline-none focus:border-neutral-900 transition-colors appearance-none cursor-pointer"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
