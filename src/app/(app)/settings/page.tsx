export const dynamic = "force-dynamic";

import { createClient } from "@/lib/supabase/server";
import { createCategory, deleteCategory } from "@/lib/actions/categories";

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("is_preset", { ascending: false })
    .order("name");

  const presets = categories?.filter((c) => c.is_preset) ?? [];
  const custom = categories?.filter((c) => !c.is_preset) ?? [];

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Settings</h1>

      <div className="bg-white border border-gray-100 rounded-2xl p-6">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">
          Categories
        </h2>

        {/* Preset list */}
        <div className="mb-6">
          <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-2">
            Preset
          </p>
          <div className="flex flex-wrap gap-2">
            {presets.map((c) => (
              <span
                key={c.id}
                className="text-xs bg-gray-50 border border-gray-200 text-gray-600 px-2.5 py-1 rounded-lg"
              >
                {c.name}
              </span>
            ))}
          </div>
        </div>

        {/* Custom list */}
        <div className="mb-6">
          <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-2">
            Custom
          </p>
          {custom.length === 0 ? (
            <p className="text-sm text-gray-400 italic">
              No custom categories yet.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {custom.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-lg"
                >
                  <span className="text-xs text-gray-700">{c.name}</span>
                  <form action={deleteCategory.bind(null, c.id)}>
                    <button
                      type="submit"
                      className="text-gray-300 hover:text-red-500 transition-colors text-xs leading-none"
                      title="Delete"
                    >
                      ✕
                    </button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add custom */}
        <form action={createCategory} className="flex gap-2">
          <input
            type="text"
            name="name"
            placeholder="New category name…"
            required
            className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
          />
          <button
            type="submit"
            className="bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors"
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
