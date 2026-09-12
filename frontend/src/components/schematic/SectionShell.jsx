// Shared wrapper for every block inside a mini mockup: registers the block as
// a connector target (data-node), handles hover/spotlight and the numbered
// badge shown on mobile (where connector lines are hidden).
export default function SectionShell({ id, children, className = "", active, dimmed, onHover, badge, badgeClass = "left-2 top-2" }) {
  return (
    <div
      data-node={`section-${id}`}
      onMouseEnter={() => onHover?.(id)}
      onMouseLeave={() => onHover?.(null)}
      className={`relative transition-all duration-300 ${className} ${
        dimmed ? "opacity-40" : "opacity-100"
      } ${active ? "ring-2 ring-[#B73225] ring-inset z-10" : ""}`}
    >
      {badge && (
        <span className={`absolute ${badgeClass} z-20 w-5 h-5 rounded-full bg-[#B73225] text-white text-[10px] font-bold flex items-center justify-center lg:hidden`}>
          {badge}
        </span>
      )}
      {children}
    </div>
  );
}
