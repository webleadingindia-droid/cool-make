import { notFound } from "next/navigation";
import SettingsEditor from "@/components/admin/SettingsEditor";
import { SETTINGS_SECTIONS } from "@/components/admin/config";
import type { SettingsKey } from "@/lib/types";

export default async function Page({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!SETTINGS_SECTIONS[key as SettingsKey]) notFound();
  return <SettingsEditor settingsKey={key} />;
}
