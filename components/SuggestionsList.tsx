"use client";

import { useMemo, useState } from "react";
import { Search, MessageSquareText, ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
import { SurveyRow } from "@/types";

const PAGE_SIZE = 5;

export default function SuggestionsList({ rows }: { rows: SurveyRow[] }) {
  const [query, setQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [page, setPage] = useState(1);

  const suggestions = useMemo(
    () => rows.filter((r) => r.suggestion && r.suggestion.trim().length > 0),
    [rows]
  );

  const filtered = useMemo(() => {
    return suggestions.filter((r) => {
      const matchesQuery = query
        ? r.suggestion.toLowerCase().includes(query.toLowerCase())
        : true;
      const matchesDate = dateFilter
        ? new Date(r.timestamp).toISOString().slice(0, 10) === dateFilter
        : true;
      return matchesQuery && matchesDate;
    });
  }, [suggestions, query, dateFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const updatePage = (next: number) => setPage(Math.min(Math.max(1, next), totalPages));

  return (
    <div className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <MessageSquareText size={18} className="text-qris-purple" />
        <h3 className="font-display font-semibold text-slate-800 dark:text-slate-100">
          Saran Responden ({filtered.length})
        </h3>
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Cari saran..."
            className="w-full rounded-full border border-black/10 bg-white/80 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-qris-blue focus:ring-2 focus:ring-qris-blue/20 dark:border-white/10 dark:bg-white/5"
          />
        </div>
        <div className="relative">
          <CalendarDays size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => {
              setDateFilter(e.target.value);
              setPage(1);
            }}
            className="rounded-full border border-black/10 bg-white/80 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-qris-blue focus:ring-2 focus:ring-qris-blue/20 dark:border-white/10 dark:bg-white/5"
          />
        </div>
      </div>

      {paginated.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">
          Tidak ada saran yang cocok dengan pencarian.
        </p>
      ) : (
        <ul className="space-y-3">
          {paginated.map((r, i) => (
            <li
              key={`${r.timestamp}-${i}`}
              className="rounded-2xl border border-black/5 bg-white/70 p-4 text-sm text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              <p>&ldquo;{r.suggestion}&rdquo;</p>
              <p className="mt-2 text-xs text-slate-400">
                {new Date(r.timestamp).toLocaleDateString("id-ID", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-3">
          <button
            onClick={() => updatePage(page - 1)}
            disabled={page === 1}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 disabled:opacity-30 dark:border-white/10"
          >
            <ChevronLeft size={14} />
          </button>
          <span className="text-xs font-medium text-slate-500">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => updatePage(page + 1)}
            disabled={page === totalPages}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 disabled:opacity-30 dark:border-white/10"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
