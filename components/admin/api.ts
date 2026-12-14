"use client";
import { getBrowserClient } from "@/lib/supabase-browser";
import { MEDIA_BUCKET } from "@/lib/supabase-env";
import { slugify } from "@/lib/site";

export const sb = () => getBrowserClient();

/** Tells the public site to refresh immediately after the admin saves something. */
export async function revalidateSite() {
  try {
    const { data } = await sb().auth.getSession();
    const token = data.session?.access_token;
    if (!token) return;
    await fetch("/api/revalidate", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
  } catch {
    /* site refreshes on its own within 60 seconds anyway */
  }
}

/** Shrinks big photos in the browser (max 2000px) so uploads are fast and pages stay light. */
async function shrink(file: File): Promise<File | Blob> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 600 * 1024) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const type = file.type === "image/png" ? "image/png" : "image/jpeg";
    const blob: Blob | null = await new Promise((r) => canvas.toBlob(r, type, 0.85));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}

export async function uploadImage(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Sirf image file upload karo.");
  if (file.size > 15 * 1024 * 1024) throw new Error("Image 15MB se chhoti honi chahiye.");
  const body = await shrink(file);
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "image";
  const path = `uploads/${Date.now()}-${base}.${body === file ? ext : file.type === "image/png" ? "png" : "jpg"}`;
  const { error } = await sb().storage.from(MEDIA_BUCKET).upload(path, body, {
    cacheControl: "31536000", upsert: false, contentType: body instanceof File ? file.type : (body as Blob).type,
  });
  if (error) throw error;
  return sb().storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}
