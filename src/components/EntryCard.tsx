import Link from "next/link";
import type { Entry } from "@/lib/types";

const CATEGORY_COLORS: Record<string, string> = {
  learned: "bg-blue-50 text-blue-700 border-blue-100",
  shipped: "bg-green-50 text-green-700 border-green-100",
  blocked: "bg-red-50 text-red-700 border-red-100",
  meeting: "bg-yellow-50 text-yellow-700 border-yellow-100",
  feedback: "bg-purple-50 text-purple-700 border-purple-100",
  misc: "bg-gray-50 text-gray-600 border-gray-200",
};

function categoryStyle(category: string) {
  return (
    CATEGORY_COLORS[category] ?? "bg-gray-50 text-gray-600 border-gray-200"
  );
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function EntryCard({ entry }: { entry: Entry }) {
  const preview =
    entry.body && entry.body.length > 120
      ? entry.body.slice(0, 120).trimEnd() + "…"
      : entry.body;

  return (
    <Link
      href={`/entries/${entry.id}`}
      className="block bg-white border border-gray-100 rounded-xl p-4 hover:border-gray-300 transition-colors group"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span
              className={`inline-flex text-xs font-medium px-2 py-0.5 rounded-md border ${categoryStyle(entry.category)}`}
            >
              {entry.category}
            </span>
            {entry.project && (
              <span className="text-xs text-gray-500 font-medium truncate">
                {entry.project}
              </span>
            )}
            {entry.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs text-gray-400">
                #{tag}
              </span>
            ))}
          </div>

          {entry.impact && (
            <p className="text-sm font-medium text-gray-800 mb-1">
              {entry.impact}
            </p>
          )}
          {preview && (
            <p className="text-sm text-gray-500 leading-relaxed">{preview}</p>
          )}
        </div>

        <span className="text-xs text-gray-400 whitespace-nowrap shrink-0">
          {formatDate(entry.date)}
        </span>
      </div>
    </Link>
  );
}
