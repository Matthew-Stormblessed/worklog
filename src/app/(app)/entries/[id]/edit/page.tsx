export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import EntryForm from "@/components/EntryForm";

export default async function EditEntryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: entry }, { data: categories }] = await Promise.all([
    supabase.from("entries").select("*").eq("id", id).single(),
    supabase.from("categories").select("*").order("name"),
  ]);

  if (!entry) notFound();

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Link
          href={`/entries/${id}`}
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          ← Entry
        </Link>
        <span className="text-gray-200">/</span>
        <h1 className="text-xl font-semibold text-gray-900">Edit entry</h1>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-6">
        <EntryForm entry={entry} categories={categories ?? []} />
      </div>
    </div>
  );
}
