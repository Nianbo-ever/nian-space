export type PostSection = "algorithms" | "never-give-up";
export type Difficulty = "Easy" | "Medium" | "Hard";
export type ProjectStatus = "Live" | "In Progress" | "Archived";
export type CommentTargetType = "post" | "project" | "wall";

export interface Post {
  id: string;
  slug: string;
  section: PostSection;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  difficulty: Difficulty | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tech_stack: string[];
  demo_url: string | null;
  repo_url: string | null;
  status: ProjectStatus;
  featured: boolean;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface CommentItem {
  id: string;
  target_type: CommentTargetType;
  target_slug: string;
  author_name: string;
  content: string;
  is_admin_reply: boolean;
  user_id: string | null;
  created_at: string;
}
