"use client";

import { useRouter, usePathname } from "next/navigation";
import type { EntryFilters } from "@/lib/types";

type Props = {
  categories: string[];
  current: EntryFilters;
};

export default function FilterBar({ categories, current }: Props) {
  const router = useRouter();
  const pathname = usePathname();

  function update(key: keyof EntryFilters, value: string) {
    const params = new URLSearchParams();
    const next = { ...current, [key]: value || undefined };
    Object.entries(next).forEach(([k, v]) => {
      if (v) params.set(k, v as string);
    });
    router.push(`${pathname}?${params.toString()}`);
  }

  function clear() {
    router.push(pathname);
  }

  const hasFilters = Object.values(current).some(Boolean);

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <select
        value={current.category ?? ""}
        onChange={(e) => update("category", e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-700"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={current.dateFrom ?? ""}
        onChange={(e) => update("dateFrom", e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-700"
        placeholder="From"
      />
      <span className="text-gray-400 text-sm">–</span>
      <input
        type="date"
        value={current.dateTo ?? ""}
        onChange={(e) => update("dateTo", e.target.value)}
        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-700"
        placeholder="To"
      />

      <input
        type="text"
        value={current.project ?? ""}
        onChange={(e) => update("project", e.target.value)}
        placeholder="Project…"
        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-700 w-32"
      />

      <input
        type="text"
        value={current.tag ?? ""}
        onChange={(e) => update("tag", e.target.value)}
        placeholder="#tag…"
        className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-gray-900 text-gray-700 w-28"
      />

      {hasFilters && (
        <button
          onClick={clear}
          className="text-sm text-gray-400 hover:text-gray-700 transition-colors"
        >
          Clear
        </button>
      )}
    </div>
  );
}
