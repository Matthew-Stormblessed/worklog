export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import DeleteButton from "@/components/DeleteButton";

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const CATEGORY_COLORS: Record<string, string> = {
  learned: "bg-blue-50 text-blue-700 border-blue-100",
  shipped: "bg-green-50 text-green-700 border-green-100",
  blocked: "bg-red-50 text-red-700 border-red-100",
  meeting: "bg-yellow-50 text-yellow-700 border-yellow-100",
  feedback: "bg-purple-50 text-purple-700 border-purple-100",
  misc: "bg-gray-50 text-gray-600 border-gray-200",
};

export default async function EntryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: entry } = await supabase
    .from("entries")
    .select("*")
    .eq("id", id)
    .single();

  if (!entry) notFound();

  const categoryStyle =
    CATEGORY_COLORS[entry.category] ??
    "bg-gray-50 text-gray-600 border-gray-200";

  return (
    <div>
      {/* Back + actions */}
      <div className="flex items-center justify-between mb-6">
        <Link
          href="/feed"
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          ← Feed
        </Link>
        <div className="flex gap-3">
          <Link
            href={`/entries/${id}/edit`}
            className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            Edit
          </Link>
          <DeleteButton id={id} />
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-2xl p-6">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className={`text-xs font-medium px-2 py-0.5 rounded-md border ${categoryStyle}`}
          >
            {entry.category}
          </span>
          <span className="text-sm text-gray-400">{formatDate(entry.date)}</span>
        </div>

        {/* Impact */}
        {entry.impact && (
          <p className="text-base font-semibold text-gray-900 mb-4">
            {entry.impact}
          </p>
        )}

        {/* Project */}
        {entry.project && (
          <div className="mb-4">
            <span className="text-xs font-medium text-gray-400 uppercase tracking-wide">
              Project
            </span>
            <p className="text-sm text-gray-700 mt-0.5">{entry.project}</p>
          </div>
        )}

        {/* Tags */}
        {entry.tags && entry.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {entry.tags.map((tag: string) => (
              <span
                key={tag}
                className="text-xs text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Body */}
        {entry.body && (
          <div className="border-t border-gray-100 pt-4 mt-4">
            <div className="prose prose-sm max-w-none text-gray-700">
              <ReactMarkdown>{entry.body}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
