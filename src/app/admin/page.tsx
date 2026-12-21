import { AdminConsole } from "@/components/AdminConsole";
import { createServerSupabaseClient, getAdminStatus } from "@/lib/supabase/server";
import type { CommentItem, Post, Project } from "@/types/blog";

export default async function AdminPage() {
  const { configured, user, isAdmin } = await getAdminStatus();

  let posts: Post[] = [];
  let projects: Project[] = [];
  let comments: CommentItem[] = [];

  if (configured && isAdmin) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const [postsRes, projectsRes, commentsRes] = await Promise.all([
        supabase.from("posts").select("*").order("created_at", { ascending: false }),
        supabase.from("projects").select("*").order("created_at", { ascending: false }),
        supabase
          .from("comments")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(50),
      ]);

      posts = (postsRes.data as Post[]) ?? [];
      projects = (projectsRes.data as Project[]) ?? [];
      comments = (commentsRes.data as CommentItem[]) ?? [];
    }
  }

  return (
    <AdminConsole
      configured={configured}
      userEmail={user?.email ?? null}
      userId={user?.id ?? null}
      isAdmin={isAdmin}
      initialPosts={posts}
      initialProjects={projects}
      initialComments={comments}
    />
  );
}
