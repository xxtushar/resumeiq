import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database, Json } from "@/types/database";

type Client = SupabaseClient<Database>;

export async function listResumes(supabase: Client, userId: string) {
  const { data, error } = await supabase
    .from("resumes")
    .select("id, title, created_at, updated_at")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false });

  if (error) throw error;
  return data;
}

export async function getResume(
  supabase: Client,
  userId: string,
  resumeId: string
) {
  const { data, error } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", userId)
    .eq("id", resumeId)
    .single();

  if (error) throw error;
  return data;
}

export async function createResume(
  supabase: Client,
  userId: string,
  input: {
    title: string;
    source: "builder";
  }
) {
  const { data, error } = await supabase
    .from("resumes")
    .insert({
      user_id: userId,
      title: input.title,
      source: input.source,
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function renameResume(
  supabase: Client,
  userId: string,
  resumeId: string,
  title: string
) {
  const { data, error } = await supabase
    .from("resumes")
    .update({ title, updated_at: new Date().toISOString() })
    .eq("user_id", userId)
    .eq("id", resumeId)
    .select("id")
    .maybeSingle();

  if (error) throw error;
  return data;
}

/** Deletes the resume row; its versions go with it via `on delete cascade`. */
export async function deleteResume(
  supabase: Client,
  userId: string,
  resumeId: string
) {
  const { data, error } = await supabase
    .from("resumes")
    .delete()
    .eq("user_id", userId)
    .eq("id", resumeId)
    .select("id")
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function getLatestVersion(
  supabase: Client,
  userId: string,
  resumeId: string
) {
  const { data, error } = await supabase
    .from("resume_versions")
    .select("*")
    .eq("user_id", userId)
    .eq("resume_id", resumeId)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function saveVersion(
  supabase: Client,
  userId: string,
  resumeId: string,
  content: Json
) {
  const { data, error } = await supabase
    .from("resume_versions")
    .insert({ user_id: userId, resume_id: resumeId, content })
    .select()
    .single();

  if (error) throw error;

  await supabase
    .from("resumes")
    .update({ updated_at: new Date().toISOString() })
    .eq("id", resumeId)
    .eq("user_id", userId);

  return data;
}
