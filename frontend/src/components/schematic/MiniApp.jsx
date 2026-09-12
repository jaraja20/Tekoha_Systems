import { Bell, Search } from "lucide-react";
import { Icon } from "./icons";
import Section from "./SectionShell";

const STATUS_COLORS = {
  ok: "#1E9E8A", aprobada: "#1E9E8A", cobrada: "#1E9E8A", entregado: "#1E9E8A", corregido: "#1E9E8A", aplicado: "#1E9E8A", resuelto: "#1E9E8A", facturada: "#1E9E8A",
  bajo: "#B73225", crítica: "#B73225", "en curso": "#B9773A", alta: "#B9773A", pendiente: "#B9773A", enviada: "#2F6DB5", "en ruta": "#2F6DB5", preparando: "#B9773A", programado: "#2F6DB5", abierta: "#2F6DB5", media: "#2F6DB5", baja: "#6b7280", nuevo: "#B73225",
};
const statusColor = (v) => STATUS_COLORS[String(v).toLowerCase()] || "#6b7280";

function Panel({ panel, accent }) {
  if (panel.type === "chart") {
    return (
      <div className="flex items-end gap-2 h-[92px] px-1">
        {panel.bars.map(([k, v]) => (
          <div key={k} className="flex-1 flex flex-col items-center gap-1">
            <div className="w-full rounded-t bg-neutral-200 flex items-end" style={{ height: 70 }}>
              <div className="w-full rounded-t" style={{ height: `${v}%`, background: accent }} />
            </div>
            <span className="text-[7px] text-neutral-500">{k}</span>
          </div>
        ))}
      </div>
    );
  }
  if (panel.type === "timeline") {
    return (
      <div className="space-y-1.5">
        {panel.items.map(([t, txt]) => (
          <div key={t + txt} className="flex gap-2 text-[8px]">
            <span className="text-neutral-400 font-mono w-8 shrink-0">{t}</span>
            <span className="relative pl-3 before:absolute before:left-0 before:top-1 before:w-1.5 before:h-1.5 before:rounded-full" style={{ "--tw-content": "" }}>
              <span className="absolute left-0 top-[3px] w-1.5 h-1.5 rounded-full" style={{ background: accent }} />
              {txt}
            </span>
          </div>
        ))}
      </div>
    );
  }
  if (panel.type === "chat") {
    return (
      <div className="space-y-1.5">
        {panel.items.map(([who, txt], i) => (
          <div key={i} className={`flex ${who === "soporte" ? "justify-end" : "justify-start"}`}>
            <span className={`max-w-[85%] rounded-lg px-2 py-1 text-[8px] leading-snug ${who === "soporte" ? "text-white" : "bg-neutral-100 text-neutral-800"}`} style={who === "soporte" ? { background: accent } : {}}>{txt}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-1.5">
      {panel.fields.map((f) => (
        <div key={f} className="h-5 rounded border border-neutral-300 bg-white px-2 flex items-center text-[7.5px] text-neutral-400">{f}</div>
      ))}
      <span className="inline-block mt-1 px-2 py-1 rounded text-[8px] font-semibold text-white" style={{ background: accent }}>{panel.cta}</span>
    </div>
  );
}

// Desktop application window: sidebar with modules, top bar, KPI cards,
// main table and a detail/action panel, plus a system status bar.
export default function MiniApp({ topic, activeSection, onHover, showBadges = true }) {
  const dim = (id) => activeSection && activeSection !== id;
  const act = (id) => activeSection === id;
  const accent = topic.accent;

  return (
    <div className="grid grid-cols-[104px_1fr] bg-[#f3f4f6] text-[#1a1a1a] font-body select-none min-h-[440px]">
      <Section id="sidebar" active={act("sidebar")} dimmed={dim("sidebar")} onHover={onHover} badge={showBadges ? "1" : null}
        className="bg-[#0f1520] text-white/80 py-3 px-2 flex flex-col max-lg:pt-8">
        <div className="flex items-center gap-1.5 px-1 mb-3">
          <span className="w-3.5 h-3.5 rounded-sm shrink-0" style={{ background: accent }} />
          <span className="text-[8px] font-display font-semibold text-white leading-tight">{topic.brand}</span>
        </div>
        {topic.modules.map((m, i) => (
          <div key={m.label} className={`flex items-center gap-1.5 px-1.5 py-1.5 rounded text-[8.5px] ${i === topic.active ? "text-white" : "text-white/60"}`} style={i === topic.active ? { background: `${accent}33`, boxShadow: `inset 2px 0 0 ${accent}` } : {}}>
            <Icon name={m.icon} size={11} strokeWidth={1.8} /> {m.label}
          </div>
        ))}
        <div className="mt-auto px-1.5 text-[7px] text-white/40">v2.4 · red local</div>
      </Section>

      <div className="flex flex-col min-w-0">
        <Section id="topbar" active={act("topbar")} dimmed={dim("topbar")} onHover={onHover} badge={showBadges ? "2" : null}
          className="flex items-center gap-2 px-3 py-2 bg-white border-b border-neutral-200">
          <div className="flex-1 h-6 rounded border border-neutral-200 bg-neutral-50 flex items-center gap-1.5 px-2 text-[8px] text-neutral-400">
            <Search size={9} /> {topic.search}
          </div>
          <span className="relative text-neutral-500"><Bell size={11} /><span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#B73225]" /></span>
          <span className="flex items-center gap-1.5 text-[8px] text-neutral-700"><span className="w-5 h-5 rounded-full text-[7px] font-bold text-white flex items-center justify-center" style={{ background: accent }}>{topic.user.slice(0, 1)}</span>{topic.user}</span>
        </Section>

        <Section id="kpis" active={act("kpis")} dimmed={dim("kpis")} onHover={onHover} badge={showBadges ? "3" : null}
          className="grid grid-cols-4 gap-2 p-3">
          {topic.kpis.map(([k, v, d]) => (
            <div key={k} className="rounded border border-neutral-200 bg-white px-2 py-1.5">
              <div className="text-[7px] uppercase tracking-wide text-neutral-500">{k}</div>
              <div className="text-[11px] font-display font-semibold leading-tight mt-0.5">{v}</div>
              {d && <div className="text-[7px] mt-0.5" style={{ color: d === "alerta" ? "#B73225" : accent }}>{d}</div>}
            </div>
          ))}
        </Section>

        <div className="grid grid-cols-[1.6fr_1fr] gap-2 px-3 pb-3 flex-1">
          <Section id="table" active={act("table")} dimmed={dim("table")} onHover={onHover} badge={showBadges ? "4" : null}
            className="rounded border border-neutral-200 bg-white overflow-x-auto min-w-0">
            <div className="px-2 py-1.5 border-b border-neutral-200 text-[8.5px] font-semibold flex items-center justify-between">
              {topic.table.title}
              <span className="text-[7px] font-normal text-neutral-400">{topic.table.rows.length} de 248</span>
            </div>
            <table className="w-full text-[7.5px]">
              <thead><tr className="bg-neutral-50 text-neutral-500">{topic.table.columns.map((c) => <th key={c} className="text-left font-medium px-2 py-1">{c}</th>)}</tr></thead>
              <tbody>
                {topic.table.rows.map((r, i) => (
                  <tr key={i} className="border-t border-neutral-100">
                    {r.map((cell, ci) => (
                      <td key={ci} className="px-2 py-1 whitespace-nowrap">
                        {ci === topic.table.statusCol ? (
                          <span className="inline-flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full" style={{ background: statusColor(cell) }} />{cell}</span>
                        ) : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>

          <Section id="panel" active={act("panel")} dimmed={dim("panel")} onHover={onHover} badge={showBadges ? "5" : null}
            className="rounded border border-neutral-200 bg-white p-2">
            <div className="text-[8.5px] font-semibold mb-2">{topic.panel.title}</div>
            <Panel panel={topic.panel} accent={accent} />
          </Section>
        </div>

        <Section id="actions" active={act("actions")} dimmed={dim("actions")} onHover={onHover} badge={showBadges ? "6" : null}
          className="flex items-center justify-between px-3 py-2 bg-white border-t border-neutral-200">
          <div className="flex gap-1.5">
            {topic.actions.map((a, i) => (
              <span key={a} className="px-2 py-1 rounded text-[7.5px] font-semibold" style={i === 0 ? { background: accent, color: "#fff" } : { background: "#eef0f3" }}>{a}</span>
            ))}
          </div>
          <span className="flex items-center gap-1.5 text-[7.5px] text-neutral-500"><span className="w-1.5 h-1.5 rounded-full bg-[#1E9E8A]" />{topic.status}</span>
        </Section>
      </div>
    </div>
  );
}
