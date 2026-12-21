import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Cpu, Flame, Lock } from "lucide-react";
import { CommentsSection } from "@/components/CommentsSection";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { getComments, getPostBySlug } from "@/lib/data";
import { getAdminStatus } from "@/lib/supabase/server";

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ post }, { comments, isDemo }, { isAdmin }] = await Promise.all([
    getPostBySlug(slug),
    getComments("post", slug),
    getAdminStatus(),
  ]);

  if (!post) {
    notFound();
  }

  const backHref = post.section === "algorithms" ? "/algorithms" : "/never-give-up";
  const backLabel = post.section === "algorithms" ? "返回算法总结" : "返回 廿泊 never give up";

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 transition hover:text-sky-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{backLabel}</span>
      </Link>

      <article className="glass-card rounded-3xl p-7 sm:p-10">
        <header className="border-b border-slate-800/80 pb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-0.5 font-mono text-xs text-sky-300">
              {post.section === "algorithms" ? (
                <Cpu className="h-3.5 w-3.5" />
              ) : (
                <Flame className="h-3.5 w-3.5" />
              )}
              {post.section === "algorithms" ? "算法总结" : "廿泊 never give up"}
            </span>
            {post.difficulty && (
              <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-xs text-amber-300">
                {post.difficulty}
              </span>
            )}
            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-400">
              <Calendar className="h-3.5 w-3.5" />
              {new Date(post.created_at).toLocaleDateString("zh-CN")}
            </span>
            {!post.published && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/18 px-2.5 py-0.5 font-mono text-xs text-amber-200">
                <Lock className="h-3 w-3" />
                仅博主可见（已对游客隐藏）
              </span>
            )}
          </div>

          <h1 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
            {post.title}
          </h1>
          {post.summary && (
            <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
              {post.summary}
            </p>
          )}

          {post.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-slate-900 px-2.5 py-0.5 font-mono text-xs text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="pt-6">
          <MarkdownRenderer content={post.content} />
        </div>
      </article>

      <CommentsSection
        targetType="post"
        targetSlug={post.slug}
        initialComments={comments}
        isDemo={isDemo}
        isAdmin={isAdmin}
      />
    </div>
  );
}
