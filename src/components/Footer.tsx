export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0f172a]/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="font-mono font-semibold text-slate-100">
            Nian<span className="text-sky-300">Space</span>
          </span>
          <span className="text-slate-600">|</span>
          <span>廿泊的空间 · Never Give Up</span>
        </div>

        <span className="font-mono text-[11px] text-slate-500">
          © {new Date().getFullYear()} NianSpace
        </span>
      </div>
    </footer>
  );
}
