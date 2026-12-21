import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, FolderGit2, GitBranch } from "lucide-react";
import { CommentsSection } from "@/components/CommentsSection";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { getComments, getProjectBySlug } from "@/lib/data";
import { getAdminStatus } from "@/lib/supabase/server";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ project }, { comments, isDemo }, { isAdmin }] = await Promise.all([
    getProjectBySlug(slug),
    getComments("project", slug),
    getAdminStatus(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition hover:text-sky-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>返回项目展示</span>
      </Link>

      <article className="glass-card rounded-3xl p-7 sm:p-10">
        <header className="border-b border-slate-800/80 pb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-0.5 font-mono text-xs text-indigo-300">
              <FolderGit2 className="h-3.5 w-3.5" />
              {project.status}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-white sm:text-3xl">{project.title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-300 sm:text-base">
            {project.tagline}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {project.tech_stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-0.5 font-mono text-xs text-sky-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500/20 px-4 py-2 font-mono text-xs text-sky-200 transition hover:bg-sky-500/30"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                访问在线预览
              </a>
            )}
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-sky-400/50"
              >
                <GitBranch className="h-3.5 w-3.5" />
                查看源码仓库
              </a>
            )}
          </div>
        </header>

        <div className="pt-6">
          <MarkdownRenderer content={project.description} />
        </div>
      </article>

      <CommentsSection
        targetType="project"
        targetSlug={project.slug}
        initialComments={comments}
        isDemo={isDemo}
        isAdmin={isAdmin}
        heading="项目交流与评论"
      />
    </div>
  );
}
