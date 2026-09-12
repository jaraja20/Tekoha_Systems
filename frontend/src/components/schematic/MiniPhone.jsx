import { Bell, ChevronLeft, Heart, Home, ShoppingBag, User } from "lucide-react";
import Section from "./SectionShell";

const TAB_ICONS = [Home, ShoppingBag, Heart, User];

// Mobile app inside a phone frame: header, hero card, list, tab bar and a
// push notification banner.
export default function MiniPhone({ topic, activeSection, onHover, showBadges = true }) {
  const dim = (id) => activeSection && activeSection !== id;
  const act = (id) => activeSection === id;
  const accent = topic.accent;

  return (
    <div className="flex justify-center py-4 bg-[#0d0d0d]">
      <div className="relative w-[300px] rounded-[34px] border-[6px] border-[#1c1c1c] bg-white overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] text-[#1a1a1a] font-body select-none">
        <div className="absolute left-1/2 -translate-x-1/2 top-2 w-20 h-4 rounded-full bg-[#1c1c1c] z-30" />

        <Section id="push" active={act("push")} dimmed={dim("push")} onHover={onHover} badge={showBadges ? "5" : null}
          className="absolute left-3 right-3 top-8 z-20 rounded-xl bg-white/95 backdrop-blur shadow-lg border border-neutral-200 p-2 flex gap-2">
          <span className="w-7 h-7 rounded-lg shrink-0" style={{ background: accent }} />
          <div className="min-w-0">
            <div className="flex justify-between text-[7px] text-neutral-500"><span>{topic.brand}</span><span>ahora</span></div>
            <div className="text-[9px] font-semibold leading-tight">{topic.push.title}</div>
            <div className="text-[8px] text-neutral-600 leading-tight truncate">{topic.push.body}</div>
          </div>
        </Section>

        <Section id="header" active={act("header")} dimmed={dim("header")} onHover={onHover} badge={showBadges ? "1" : null} badgeClass="left-3 top-[88px]"
          className="pt-8 pb-2 px-4 text-white" >
          <div className="pt-12 flex items-center justify-between" style={{ background: "transparent" }}>
            <ChevronLeft size={14} className="text-neutral-800" />
            <div className="text-[11px] font-display font-semibold text-neutral-900">{topic.headerTitle}</div>
            <span className="relative text-neutral-800"><Bell size={13} /><span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full" style={{ background: accent }} /></span>
          </div>
        </Section>

        <Section id="hero" active={act("hero")} dimmed={dim("hero")} onHover={onHover} badge={showBadges ? "2" : null}
          className="mx-3 my-2 rounded-2xl overflow-hidden relative h-[120px] text-white">
          <img src={topic.image} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute left-3 right-3 bottom-3">
            <div className="text-[11px] font-display font-semibold leading-tight">{topic.hero.title}</div>
            <div className="text-[8px] text-white/80">{topic.hero.sub}</div>
            <span className="mt-1.5 inline-block px-2.5 py-1 rounded-full text-[8px] font-semibold" style={{ background: accent }}>{topic.hero.cta}</span>
          </div>
        </Section>

        <Section id="list" active={act("list")} dimmed={dim("list")} onHover={onHover} badge={showBadges ? "3" : null}
          className="px-3 pb-3 space-y-2">
          {topic.list.map(([t, d, r]) => (
            <div key={t} className="flex items-center gap-2 rounded-xl border border-neutral-200 p-2">
              <span className="w-9 h-9 rounded-lg shrink-0" style={{ background: `${accent}22` }} />
              <div className="min-w-0 flex-1">
                <div className="text-[9px] font-semibold leading-tight">{t}</div>
                <div className="text-[7.5px] text-neutral-500">{d}</div>
              </div>
              <span className="text-[8px] font-semibold" style={{ color: accent }}>{r}</span>
            </div>
          ))}
        </Section>

        <Section id="tabbar" active={act("tabbar")} dimmed={dim("tabbar")} onHover={onHover} badge={showBadges ? "4" : null}
          className="grid grid-cols-4 border-t border-neutral-200 bg-white px-2 pt-2 pb-4">
          {topic.tabs.map((t, i) => {
            const TabIcon = TAB_ICONS[i] || Home;
            return (
              <div key={t} className="flex flex-col items-center gap-0.5 text-[7px]" style={{ color: i === 0 ? accent : "#9ca3af" }}>
                <TabIcon size={13} strokeWidth={i === 0 ? 2.2 : 1.6} />{t}
              </div>
            );
          })}
        </Section>
        <div className="absolute left-1/2 -translate-x-1/2 bottom-1.5 w-24 h-1 rounded-full bg-neutral-300" />
      </div>
    </div>
  );
}
