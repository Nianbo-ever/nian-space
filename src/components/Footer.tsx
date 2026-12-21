import Link from "next/link";

export function Footer({ supabaseReady }: { supabaseReady: boolean }) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0f172a]/55 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-7 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="font-mono font-semibold text-slate-100">
            Nian<span className="text-sky-300">Space</span>
          </span>
          <span className="text-slate-600">|</span>
          <span>廿泊的空间 · Never Give Up</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300">
            <span
              className={`h-2 w-2 rounded-full ${
                supabaseReady
                  ? "bg-teal-300 shadow-[0_0_8px_#5eead4]"
                  : "bg-amber-300 shadow-[0_0_8px_#fcd34d]"
              }`}
            />
            {supabaseReady ? "Supabase RLS Live" : "本地演示模式"}
          </span>
          <Link href="/admin" className="font-mono text-slate-400 hover:text-sky-300">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
