import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminStatus } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const { isAdmin } = await getAdminStatus();
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = (await request.json().catch(() => ({}))) as { tag?: string };
  const tag = body.tag === "projects" ? "projects" : "posts";
  revalidateTag(tag, "max");

  return NextResponse.json({ revalidated: true, tag });
}
