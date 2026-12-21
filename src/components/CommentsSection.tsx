"use client";

import { useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { MessageSquare, Send, ShieldCheck, Sparkles, Trash2, User } from "lucide-react";
import { createClient, getSupabaseConfig } from "@/lib/supabase/client";
import {
  createOrGetGuestProfile,
  getGuestProfile,
  getMyCommentIds,
  recordMyCommentId,
  removeMyCommentId,
} from "@/lib/guest";
import type { CommentItem, CommentTargetType } from "@/types/blog";

interface CommentsSectionProps {
  targetType: CommentTargetType;
  targetSlug: string;
  initialComments: CommentItem[];
  isDemo: boolean;
  isAdmin: boolean;
  heading?: string;
}

export function CommentsSection({
  targetType,
  targetSlug,
  initialComments,
  isDemo,
  isAdmin,
  heading = "互动评论区",
}: CommentsSectionProps) {
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [authorName, setAuthorName] = useState(isAdmin ? "廿泊 (Nian)" : "");
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [myCommentIds, setMyCommentIds] = useState<string[]>([]);
  const [pendingIds, setPendingIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  useEffect(() => {
    setMyCommentIds(getMyCommentIds());

    if (!isAdmin) {
      const guest = getGuestProfile();
      if (guest) {
        setAuthorName(guest.name);
      }
    }

    // 使用本地 getSession() 毫秒级读取已有会话，避免多余的网络往返
    const supabase = createClient();
    if (supabase) {
      supabase.auth.getSession().then(({ data }) => {
        setCurrentUserId(data.session?.user?.id ?? null);
      });
    }
  }, [isAdmin]);

  function handleQuickGuestId() {
    const profile = createOrGetGuestProfile();
    setAuthorName(profile.name);
    setFeedback({
      type: "ok",
      text: `已自动分配游客身份：${profile.name}（ID: ${profile.id}）`,
    });
  }

  function canDeleteComment(item: CommentItem): boolean {
    if (pendingIds.includes(item.id)) return false;
    if (isAdmin) return true;
    if (currentUserId && item.user_id && item.user_id === currentUserId) return true;
    if (myCommentIds.includes(item.id)) return true;
    return false;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = authorName.trim();
    const trimmedContent = content.trim();
    if (!trimmedName || !trimmedContent) {
      setFeedback({ type: "err", text: "请填写你的昵称和评论内容。" });
      return;
    }

    const tempId = `temp-${Date.now()}`;
    const optimisticComment: CommentItem = {
      id: tempId,
      target_type: targetType,
      target_slug: targetSlug,
      author_name: trimmedName,
      content: trimmedContent,
      is_admin_reply: isAdmin,
      user_id: currentUserId,
      created_at: new Date().toISOString(),
    };

    // 乐观更新（Optimistic UI）：0ms 立刻上屏、清空输入框，消除网络等待感
    setComments((prev) => [optimisticComment, ...prev]);
    setContent("");
    setFeedback(null);

    if (isDemo) {
      recordMyCommentId(tempId);
      setMyCommentIds((prev) => [tempId, ...prev]);
      setFeedback({ type: "ok", text: "演示模式：评论已在当前页面显示。" });
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setComments((prev) => prev.filter((c) => c.id !== tempId));
      setContent(trimmedContent);
      setFeedback({ type: "err", text: "Supabase 客户端未初始化。" });
      return;
    }

    setSubmitting(true);
    setPendingIds((prev) => [...prev, tempId]);

    const guestProfile = !currentUserId ? createOrGetGuestProfile() : null;

    // 仅发 1 次核心写入请求（省掉之前串行的 getUser() 与阻塞式 secret 写入）
    const { data, error } = await supabase
      .from("comments")
      .insert({
        target_type: targetType,
        target_slug: targetSlug,
        author_name: trimmedName,
        content: trimmedContent,
        is_admin_reply: isAdmin,
        user_id: currentUserId,
      })
      .select()
      .single();

    setSubmitting(false);
    setPendingIds((prev) => prev.filter((id) => id !== tempId));

    if (error || !data) {
      // 网络失败时优雅回滚
      setComments((prev) => prev.filter((c) => c.id !== tempId));
      setContent(trimmedContent);
      setFeedback({
        type: "err",
        text: `发表评论失败：${error?.message ?? "请稍后重试"}`,
      });
      return;
    }

    const inserted = data as CommentItem;

    // 用真实云端记录无缝替换临时条目
    setComments((prev) => prev.map((c) => (c.id === tempId ? inserted : c)));
    recordMyCommentId(inserted.id);
    setMyCommentIds((prev) => [inserted.id, ...prev]);
    setFeedback({ type: "ok", text: "评论已同步到云端 ✨" });

    // 后台异步绑定游客删除凭证，不阻塞界面响应
    if (guestProfile) {
      void supabase.from("comment_secrets").insert({
        comment_id: inserted.id,
        secret_token: guestProfile.secret,
      });
    }
  }

  async function handleDelete(id: string) {
    const backup = comments;
    // 乐观删除：0ms 立刻从列表消失
    setComments((prev) => prev.filter((c) => c.id !== id));
    removeMyCommentId(id);
    setMyCommentIds((prev) => prev.filter((cid) => cid !== id));

    if (isDemo) return;

    const config = getSupabaseConfig();
    if (!config) return;

    const guest = getGuestProfile();
    const client =
      !isAdmin && !currentUserId && guest?.secret
        ? createBrowserClient(config.url, config.key, {
            global: {
              headers: {
                "x-guest-token": guest.secret,
              },
            },
          })
        : createClient();

    if (!client) return;

    const { error } = await client.from("comments").delete().eq("id", id);
    if (error) {
      // 删除失败则回滚恢复
      setComments(backup);
      recordMyCommentId(id);
      setMyCommentIds((prev) => [id, ...prev]);
      setFeedback({ type: "err", text: `删除失败：${error.message}` });
    }
  }

  return (
    <section className="glass-card rounded-2xl p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-400">
            <MessageSquare className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-white">{heading}</h2>
            <p className="text-xs text-slate-400">
              游客可自由发表并删除自己的评论（正文内容仅博主本人可编辑）
            </p>
          </div>
        </div>
        <span className="rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-300">
          {comments.length} 条评论
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mb-8 space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            maxLength={40}
            placeholder="你的昵称（或点右侧一键分配游客 ID）"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none sm:w-64"
          />
          {isAdmin ? (
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/30 bg-violet-500/10 px-3 py-2 text-xs text-violet-200">
              <ShieldCheck className="h-4 w-4" />
              当前以博主身份回复，将自动附带「博主」徽章
            </div>
          ) : (
            <button
              type="button"
              onClick={handleQuickGuestId}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-300/30 bg-sky-400/12 px-3.5 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-400/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>免邮箱分配游客 ID</span>
            </button>
          )}
        </div>

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={3}
          maxLength={2000}
          placeholder="写下你的想法、算法优化建议，或者留下一句鼓励..."
          className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-sky-400/60 focus:outline-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          {feedback ? (
            <p
              className={`text-xs ${
                feedback.type === "ok" ? "text-emerald-300" : "text-rose-300"
              }`}
            >
              {feedback.text}
            </p>
          ) : (
            <span className="text-xs text-slate-500">
              已启用乐观更新 · 评论秒级上屏
            </span>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-2.5 text-sm font-medium text-white shadow-[0_0_24px_rgba(56,189,248,0.28)] transition hover:brightness-110 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>{submitting ? "同步中..." : "发表评论"}</span>
          </button>
        </div>
      </form>

      {comments.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 py-10 text-center text-sm text-slate-400">
          还没有评论，来抢第一个沙发吧 ✨
        </div>
      ) : (
        <div className="space-y-3">
          {comments.map((item) => {
            const isSyncing = pendingIds.includes(item.id);
            const allowDelete = canDeleteComment(item);
            return (
              <div
                key={item.id}
                className={`rounded-xl border p-4 transition ${
                  isSyncing
                    ? "border-sky-400/30 bg-slate-950/40 opacity-80"
                    : "border-slate-800/80 bg-slate-950/55"
                }`}
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-300">
                      <User className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium text-slate-100">
                      {item.author_name}
                    </span>
                    {item.is_admin_reply && (
                      <span className="rounded-full border border-sky-400/40 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                        博主
                      </span>
                    )}
                    {!isAdmin && allowDelete && (
                      <span className="rounded-full border border-white/10 bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                        我
                      </span>
                    )}
                    {isSyncing && (
                      <span className="font-mono text-[10px] text-sky-300">
                        同步中...
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <time className="font-mono text-[11px] text-slate-500">
                      {new Date(item.created_at).toLocaleString("zh-CN", {
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </time>
                    {allowDelete && (
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        title="删除评论"
                        className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>删除</span>
                      </button>
                    )}
                  </div>
                </div>

                <p className="whitespace-pre-wrap pl-9 text-sm leading-6 text-slate-300">
                  {item.content}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
