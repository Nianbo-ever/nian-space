"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight, Calendar, Cpu, Lock, Search, Tag } from "lucide-react";
import { Reveal, SpotlightCard } from "@/components/MotionPrimitives";
import type { Difficulty, Post } from "@/types/blog";

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  Easy: "border-teal-300/35 bg-teal-400/15 text-teal-200",
  Medium: "border-amber-300/35 bg-amber-400/15 text-amber-200",
  Hard: "border-rose-300/35 bg-rose-400/15 text-rose-200",
};

export function AlgorithmExplorer({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<string>("ALL");
  const [selectedTag, setSelectedTag] = useState<string>("ALL");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (difficulty !== "ALL" && post.difficulty !== difficulty) return false;
      if (selectedTag !== "ALL" && !post.tags.includes(selectedTag)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, query, difficulty, selectedTag]);

  return (
    <div className="space-y-5">
      <div className="glass-card space-y-3 rounded-2xl p-3.5 sm:p-4">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索算法（DP、二分、Dijkstra...）"
              className="w-full rounded-xl border border-white/10 bg-slate-900/60 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-400 focus:border-sky-300/50 focus:outline-none"
            />
          </div>

          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
            {(["ALL", "Easy", "Medium", "Hard"] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setDifficulty(level)}
                className={`shrink-0 rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                  difficulty === level
                    ? "border-sky-300/50 bg-sky-400/20 text-sky-100"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
                }`}
              >
                {level === "ALL" ? "全部" : level}
              </button>
            ))}
          </div>
        </div>

        {allTags.length > 0 && (
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-white/[0.08] pt-2.5">
            <Tag className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <button
              type="button"
              onClick={() => setSelectedTag("ALL")}
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs transition ${
                selectedTag === "ALL"
                  ? "bg-sky-400/20 text-sky-200"
                  : "bg-white/[0.05] text-slate-300"
              }`}
            >
              全部
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs transition ${
                  selectedTag === tag
                    ? "bg-sky-400/20 text-sky-200"
                    : "bg-white/[0.05] text-slate-300"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center text-sm text-slate-300">
          暂无匹配的算法总结
        </div>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2">
          {filtered.map((post, i) => (
            <Reveal key={post.id} delay={i * 0.05}>
              <SpotlightCard className="group h-full rounded-2xl">
                <Link
                  href={`/posts/${post.slug}`}
                  className="flex h-full flex-col justify-between p-5"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-sky-300/25 bg-sky-400/15 text-sky-300">
                        <Cpu className="h-4 w-4" />
                      </span>
                      <div className="flex items-center gap-2">
                        {!post.published && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/18 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                            <Lock className="h-2.5 w-2.5" />
                            仅你可见
                          </span>
                        )}
                        {post.difficulty && (
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                              DIFFICULTY_STYLES[post.difficulty]
                            }`}
                          >
                            {post.difficulty}
                          </span>
                        )}
                        <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300" />
                      </div>
                    </div>

                    <h3 className="text-base font-semibold leading-snug text-slate-100 transition group-hover:text-sky-200 sm:text-lg">
                      {post.title}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/[0.06] px-2 py-0.5 font-mono text-[11px] text-slate-200"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Calendar className="h-3 w-3" />
                      {new Date(post.created_at).toLocaleDateString("zh-CN")}
                    </span>
                  </div>
                </Link>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
