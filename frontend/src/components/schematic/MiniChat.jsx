import { Bot, FileText, MessageCircle, Phone, UserCheck } from "lucide-react";
import Section from "./SectionShell";

// WhatsApp-style assistant: channel header, conversation, knowledge sources,
// human handoff rule and metrics strip.
export default function MiniChat({ topic, activeSection, onHover, showBadges = true }) {
  const dim = (id) => activeSection && activeSection !== id;
  const act = (id) => activeSection === id;
  const accent = topic.accent;

  return (
    <div className="grid grid-cols-[1.35fr_1fr] bg-[#efe7dd] text-[#1a1a1a] font-body select-none min-h-[420px]">
      <div className="flex flex-col min-w-0 border-r border-black/10">
        <Section id="channel" active={act("channel")} dimmed={dim("channel")} onHover={onHover} badge={showBadges ? "1" : null}
          className="flex items-center gap-2 px-3 py-2 bg-[#075e54] text-white max-lg:pl-9">
          <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center"><Bot size={14} /></span>
          <div className="min-w-0">
            <div className="text-[10px] font-semibold leading-tight">{topic.contact}</div>
            <div className="text-[7.5px] text-white/70 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />{topic.channel} · responde en segundos</div>
          </div>
          <div className="ml-auto flex gap-2 text-white/80"><Phone size={11} /><MessageCircle size={11} /></div>
        </Section>

        <Section id="conversation" active={act("conversation")} dimmed={dim("conversation")} onHover={onHover} badge={showBadges ? "2" : null}
          className="flex-1 p-3 space-y-2 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%3E%3Ccircle%20cx%3D%2210%22%20cy%3D%2210%22%20r%3D%221%22%20fill%3D%22%23d9cfc2%22%2F%3E%3C%2Fsvg%3E')]">
          {topic.messages.map(([from, text], i) => (
            <div key={i} className={`flex ${from === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[82%] rounded-lg px-2 py-1.5 text-[8.5px] leading-snug shadow-sm ${from === "user" ? "bg-[#dcf8c6]" : "bg-white"}`}>
                {text}
                <div className="text-[6.5px] text-neutral-400 text-right mt-0.5">{from === "user" ? "10:4" + i : "10:4" + i + " ✓✓"}</div>
              </div>
            </div>
          ))}
          <div className="flex justify-start"><div className="bg-white rounded-lg px-2 py-1.5 text-[8px] text-neutral-400 shadow-sm">escribiendo…</div></div>
        </Section>
      </div>

      <div className="flex flex-col bg-white min-w-0">
        <Section id="knowledge" active={act("knowledge")} dimmed={dim("knowledge")} onHover={onHover} badge={showBadges ? "3" : null}
          className="p-3 border-b border-neutral-200">
          <div className="text-[8px] uppercase tracking-wide text-neutral-500 mb-1.5">Fuentes usadas en esta respuesta</div>
          <div className="space-y-1">
            {topic.knowledge.map((k) => (
              <div key={k} className="flex items-center gap-1.5 rounded border border-neutral-200 px-2 py-1 text-[8px]">
                <FileText size={9} style={{ color: accent }} /> {k}
              </div>
            ))}
          </div>
        </Section>

        <Section id="handoff" active={act("handoff")} dimmed={dim("handoff")} onHover={onHover} badge={showBadges ? "4" : null}
          className="p-3 border-b border-neutral-200">
          <div className="text-[8px] uppercase tracking-wide text-neutral-500 mb-1.5">Regla de derivación</div>
          <div className="flex gap-2 items-start rounded-lg bg-neutral-50 border border-neutral-200 p-2">
            <UserCheck size={12} className="shrink-0" style={{ color: accent }} />
            <p className="text-[8px] leading-snug text-neutral-700">{topic.handoff}</p>
          </div>
          <span className="mt-1.5 inline-block px-2 py-0.5 rounded-full text-[7.5px] font-semibold text-white" style={{ background: accent }}>Derivar a humano</span>
        </Section>

        <Section id="metrics" active={act("metrics")} dimmed={dim("metrics")} onHover={onHover} badge={showBadges ? "5" : null}
          className="p-3 mt-auto">
          <div className="text-[8px] uppercase tracking-wide text-neutral-500 mb-1.5">Métricas</div>
          <div className="grid grid-cols-3 gap-1.5">
            {topic.metrics.map(([k, v]) => (
              <div key={k} className="rounded border border-neutral-200 p-1.5">
                <div className="text-[10px] font-display font-semibold leading-tight" style={{ color: accent }}>{v}</div>
                <div className="text-[6.5px] text-neutral-500 leading-tight mt-0.5">{k}</div>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}
