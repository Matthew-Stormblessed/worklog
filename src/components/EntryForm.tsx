"use client";

import { useState, useTransition } from "react";
import { createEntry, updateEntry } from "@/lib/actions/entries";
import type { Entry, Category } from "@/lib/types";
import ReactMarkdown from "react-markdown";

type Props = {
  entry?: Entry;
  categories: Category[];
};

export default function EntryForm({ entry, categories }: Props) {
  const isEditing = !!entry;
  const [isPending, startTransition] = useTransition();
  const [body, setBody] = useState(entry?.body ?? "");
  const [preview, setPreview] = useState(false);

  function handleSubmit(formData: FormData) {
    formData.set("body", body);
    startTransition(async () => {
      if (isEditing) {
        await updateEntry(entry.id, formData);
      } else {
        await createEntry(formData);
      }
    });
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <form action={handleSubmit} className="flex flex-col gap-5">
      {/* Date + Category row */}
      <div className="flex gap-4">
        <div className="flex flex-col gap-1 flex-1">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Date
          </label>
          <input
            type="date"
            name="date"
            defaultValue={entry?.date ?? today}
            required
            className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
          />
        </div>

        <div className="flex flex-col gap-1 flex-1">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Category
          </label>
          <select
            name="category"
            defaultValue={entry?.category ?? ""}
            required
            className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
          >
            <option value="" disabled>
              Pick one…
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Project / Initiative
        </label>
        <input
          type="text"
          name="project"
          defaultValue={entry?.project ?? ""}
          placeholder="e.g. Auth refactor, Q1 planning…"
          className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
        />
      </div>

      {/* Impact */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Impact / Outcome
        </label>
        <input
          type="text"
          name="impact"
          defaultValue={entry?.impact ?? ""}
          placeholder="e.g. Reduced deploy time by 40%"
          className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
        />
      </div>

      {/* Tags */}
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Tags
        </label>
        <input
          type="text"
          name="tags"
          defaultValue={entry?.tags.join(", ") ?? ""}
          placeholder="typescript, ci, docker  (comma-separated)"
          className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white"
        />
      </div>

      {/* Body */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
            Notes (Markdown)
          </label>
          <button
            type="button"
            onClick={() => setPreview((p) => !p)}
            className="text-xs text-gray-400 hover:text-gray-700 transition-colors"
          >
            {preview ? "Edit" : "Preview"}
          </button>
        </div>

        {preview ? (
          <div className="border border-gray-200 rounded-xl px-4 py-3 bg-white min-h-[160px] text-sm prose prose-sm max-w-none">
            {body ? (
              <ReactMarkdown>{body}</ReactMarkdown>
            ) : (
              <p className="text-gray-400 italic">Nothing to preview.</p>
            )}
          </div>
        ) : (
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="What did you work on? What did you learn?"
            rows={8}
            className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-900 bg-white font-mono leading-relaxed resize-y"
          />
        )}
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="bg-gray-900 hover:bg-gray-800 disabled:opacity-60 text-white font-medium text-sm px-5 py-2.5 rounded-xl transition-colors"
        >
          {isPending ? "Saving…" : isEditing ? "Save changes" : "Save entry"}
        </button>
      </div>
    </form>
  );
}
