"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createEntry(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const tags = (formData.get("tags") as string)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const { data, error } = await supabase
    .from("entries")
    .insert({
      user_id: user.id,
      date: formData.get("date") as string,
      category: formData.get("category") as string,
      tags,
      project: (formData.get("project") as string) || null,
      impact: (formData.get("impact") as string) || null,
      body: (formData.get("body") as string) || null,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);

  revalidatePath("/feed");
  redirect(`/entries/${data.id}`);
}

export async function updateEntry(id: string, formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const tags = (formData.get("tags") as string)
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const { error } = await supabase
    .from("entries")
    .update({
      date: formData.get("date") as string,
      category: formData.get("category") as string,
      tags,
      project: (formData.get("project") as string) || null,
      impact: (formData.get("impact") as string) || null,
      body: (formData.get("body") as string) || null,
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);

  revalidatePath("/feed");
  revalidatePath(`/entries/${id}`);
  redirect(`/entries/${id}`);
}

export async function deleteEntry(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase
    .from("entries")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);

  revalidatePath("/feed");
  redirect("/feed");
}
