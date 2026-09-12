export default function BrowserFrame({ url = "tusitio.com.py", children, className = "" }) {
  return (
    <div
      className={`rounded-xl overflow-hidden border border-white/10 bg-[#0d0d0d] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ${className}`}
    >
      <div className="flex items-center gap-2 px-3 py-2 bg-[#161616] border-b border-white/10">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 h-5 rounded-md bg-black/60 border border-white/10 flex items-center px-2 text-[10px] text-white/40 font-mono">
          https://{url}
        </div>
      </div>
      {children}
    </div>
  );
}
