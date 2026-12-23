"use server";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase-server";

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createBrand(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return { error: "Brand name is required." };

  const slug = slugify(name);
  if (!slug) return { error: "Brand name must contain letters or numbers." };

  const supabase = await createClient();
  const { error } = await supabase.from("brands").insert({ name, slug });

  if (error) {
    return {
      error:
        error.code === "23505"
          ? "A brand with that name already exists."
          : error.message,
    };
  }

  revalidatePath("/admin/brands");
  return { error: null };
}

export async function setBrandActive(id: string, active: boolean) {
  const supabase = await createClient();
  const { error } = await supabase.from("brands").update({ active }).eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/admin/brands");
  return { error: null };
}