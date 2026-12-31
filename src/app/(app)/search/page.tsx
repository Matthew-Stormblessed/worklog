export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import EntryCard from "@/components/EntryCard";
import type { Entry } from "@/lib/types";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const supabase = await createClient();

  let entries: Entry[] = [];
  let error: string | null = null;

  if (q && q.trim()) {
    const { data, error: err } = await supabase
      .from("entries")
      .select("*")
      .textSearch("search_vector", q.trim(), {
        type: "websearch",
        config: "english",
      })
      .order("date", { ascending: false });

    if (err) error = err.message;
    else entries = data ?? [];
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Search</h1>

      <form method="GET" action="/search">
        <div className="flex gap-2">
          <input
            name="q"
            defaultValue={q ?? ""}
            placeholder="Search entries…"
            autoFocus
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
          />
          <button
            type="submit"
            className="bg-gray-900 text-white text-sm font-medium px-4 py-2.5 rounded-xl hover:bg-gray-800 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {error && (
        <p className="mt-4 text-red-500 text-sm">Search failed: {error}</p>
      )}

      {q && !error && (
        <p className="mt-4 text-sm text-gray-400">
          {entries.length} result{entries.length !== 1 ? "s" : ""} for &ldquo;
          {q}&rdquo;
        </p>
      )}

      {entries.length > 0 && (
        <div className="mt-4 flex flex-col gap-3">
          {entries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
