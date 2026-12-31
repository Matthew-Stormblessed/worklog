export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import EntryForm from "@/components/EntryForm";
import Link from "next/link";

export default async function NewEntryPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Link href="/feed" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
          ← Feed
        </Link>
        <span className="text-gray-200">/</span>
        <h1 className="text-xl font-semibold text-gray-900">New entry</h1>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-6">
        <EntryForm categories={categories ?? []} />
      </div>
    </div>
  );
}
