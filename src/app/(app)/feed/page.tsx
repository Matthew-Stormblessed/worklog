export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import EntryCard from "@/components/EntryCard";
import FilterBar from "@/components/FilterBar";
import type { Entry } from "@/lib/types";

type SearchParams = {
  category?: string;
  tag?: string;
  project?: string;
  dateFrom?: string;
  dateTo?: string;
};

export default async function FeedPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  // Fetch categories for the filter bar
  const { data: categories } = await supabase
    .from("categories")
    .select("name")
    .order("name");

  // Build query
  let query = supabase
    .from("entries")
    .select("*")
    .order("date", { ascending: false })
    .order("created_at", { ascending: false });

  if (params.category) query = query.eq("category", params.category);
  if (params.tag) query = query.contains("tags", [params.tag]);
  if (params.project) query = query.ilike("project", `%${params.project}%`);
  if (params.dateFrom) query = query.gte("date", params.dateFrom);
  if (params.dateTo) query = query.lte("date", params.dateTo);

  const { data: entries, error } = await query;

  if (error) {
    return <p className="text-red-500 text-sm">Failed to load entries.</p>;
  }

  const categoryNames = (categories ?? []).map((c) => c.name);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-gray-900">Feed</h1>
        <span className="text-sm text-gray-400">
          {entries?.length ?? 0} entr{entries?.length === 1 ? "y" : "ies"}
        </span>
      </div>

      <FilterBar categories={categoryNames} current={params} />

      {entries && entries.length > 0 ? (
        <div className="mt-4 flex flex-col gap-3">
          {entries.map((entry: Entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      ) : (
        <div className="mt-16 text-center">
          <p className="text-gray-400 text-sm mb-4">No entries yet.</p>
          <Link
            href="/entries/new"
            className="bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Log your first entry
          </Link>
        </div>
      )}
    </div>
  );
}
