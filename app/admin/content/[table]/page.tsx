import { notFound } from "next/navigation";
import ResourceManager from "@/components/admin/ResourceManager";
import { RESOURCES } from "@/components/admin/config";

export default async function Page({ params }: { params: Promise<{ table: string }> }) {
  const { table } = await params;
  const cfg = RESOURCES[table];
  if (!cfg) notFound();
  return <ResourceManager cfg={cfg} />;
}
