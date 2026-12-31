"use client";

import { useTransition } from "react";
import { deleteEntry } from "@/lib/actions/entries";

export default function DeleteButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("Delete this entry? This cannot be undone.")) return;
    startTransition(() => deleteEntry(id));
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="text-sm font-medium text-red-400 hover:text-red-600 transition-colors disabled:opacity-50"
    >
      {isPending ? "Deleting…" : "Delete"}
    </button>
  );
}
