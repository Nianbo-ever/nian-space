import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, GitBranch, Lock, Sparkles, Terminal } from "lucide-react";
import { CatProjectIcon } from "@/components/CatIcons";
import { ParallaxFrame, Reveal, SpotlightCard } from "@/components/MotionPrimitives";
import { getProjects } from "@/lib/data";
import { getAdminStatus } from "@/lib/supabase/server";

const STATUS_STYLE = {
  Live: "border-teal-300/35 bg-teal-400/18 text-teal-200",
  "In Progress": "border-amber-300/35 bg-amber-400/18 text-amber-200",
  Archived: "border-slate-500/40 bg-slate-700/60 text-slate-200",
};

export default async function ProjectsPage() {
  const { isAdmin } = await getAdminStatus();
  const { projects } = await getProjects(isAdmin);

  return (
    <div className="space-y-6 sm:space-y-8">
      <Reveal>
        <section className="glass-card relative overflow-hidden rounded-[28px]">
          <ParallaxFrame className="h-40 w-full sm:h-52">
            <Image
              src="/images/gouache-projects.jpg"
              alt="项目展示手绘水粉树屋双猫"
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          </ParallaxFrame>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131b30] via-[#131b30]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 sm:p-8">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300/35 bg-indigo-400/20 px-3 py-0.5 font-mono text-[11px] text-indigo-200 backdrop-blur">
                <CatProjectIcon className="h-3.5 w-3.5" />
                PROJECTS
              </div>
              <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">项目展示</h1>
            </div>
            <span className="rounded-xl border border-white/15 bg-slate-900/65 px-3 py-1.5 font-mono text-xs text-indigo-200 backdrop-blur">
              {projects.length} 个项目
            </span>
          </div>
        </section>
      </Reveal>

      {/* 纯净现代工程卡片（无猫猫封面图，信息聚焦、清爽利落） */}
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 0.08}>
            <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl p-6">
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-300/30 bg-indigo-400/15 text-indigo-200">
                      <Terminal className="h-4 w-4" />
                    </span>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                        STATUS_STYLE[project.status]
                      }`}
                    >
                      {project.status}
                    </span>
                    {!project.published && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/20 px-2 py-0.5 font-mono text-[10px] text-amber-100">
                        <Lock className="h-2.5 w-2.5" />
                        已隐藏
                      </span>
                    )}
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-sky-300/35 bg-sky-400/15 px-2 py-0.5 font-mono text-[10px] text-sky-200">
                        <Sparkles className="h-3 w-3" />
                        精选
                      </span>
                    )}
                  </div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                    aria-label={project.title}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                <Link href={`/projects/${project.slug}`}>
                  <h2 className="text-lg font-bold text-white transition group-hover:text-sky-200 sm:text-xl">
                    {project.title}
                  </h2>
                </Link>
                <p className="mt-2 line-clamp-2 text-xs leading-6 text-slate-300/85 sm:text-sm">
                  {project.tagline}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-sky-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                <div className="flex items-center gap-2.5">
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-slate-200 hover:border-sky-300/40 hover:text-sky-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Demo
                    </a>
                  )}
                  {project.repo_url && (
                    <a
                      href={project.repo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-slate-200 hover:border-sky-300/40 hover:text-sky-200"
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                      Code
                    </a>
                  )}
                </div>

                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-sky-300 hover:text-sky-200"
                >
                  查看复盘 <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
