"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
};

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
});

/** Contact-form inbox. RLS only returns rows to the owner role (0003). */
export default function Messages() {
  const [messages, setMessages] = useState<Message[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const { data, error } = await createClient()
      .from("contact_messages")
      .select("id, name, email, message, created_at")
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    else setMessages(data ?? []);
  }, []);

  useEffect(() => {
    // Defer so the fetch's setState runs after the effect, not inside it.
    const t = setTimeout(() => void load(), 0);
    return () => clearTimeout(t);
  }, [load]);

  async function remove(id: string) {
    if (!window.confirm("Delete this message?")) return;
    setError(null);
    const { data, error } = await createClient()
      .from("contact_messages")
      .delete()
      .eq("id", id)
      .select("id");
    if (error) setError(error.message);
    else if (!data?.length) setError("Nothing was deleted — check you are signed in as the owner.");
    else await load();
  }

  return (
    <section className="space-y-4" aria-labelledby="inbox-heading">
      <div className="flex items-center justify-between gap-4">
        <h2 id="inbox-heading" className="font-semibold">
          Inbox
          {messages && ` (${messages.length})`}
        </h2>
        <button
          type="button"
          onClick={() => void load()}
          className="rounded-md border border-neutral-700 px-3 py-1.5 text-sm text-neutral-300 hover:border-neutral-500"
        >
          Refresh
        </button>
      </div>
      {error && (
        <p className="text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
      {messages === null && !error && (
        <p className="text-sm text-neutral-400">Loading messages…</p>
      )}
      {messages?.length === 0 && (
        <p className="text-sm text-neutral-400">No messages yet.</p>
      )}
      {messages?.map((m) => (
        <article
          key={m.id}
          className="space-y-2 rounded-lg border border-neutral-800 bg-neutral-950 p-4"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm">
              <span className="font-semibold">{m.name}</span>{" "}
              <a
                href={`mailto:${m.email}`}
                className="text-emerald-400 underline underline-offset-4 hover:text-emerald-300"
              >
                {m.email}
              </a>
            </p>
            <time
              dateTime={m.created_at}
              className="font-mono text-xs text-neutral-400"
            >
              {dateFormat.format(new Date(m.created_at))}
            </time>
          </div>
          <p className="whitespace-pre-wrap break-words text-sm text-neutral-300">
            {m.message}
          </p>
          <button
            type="button"
            onClick={() => remove(m.id)}
            className="rounded-md border border-red-900/60 px-3 py-1.5 text-sm text-red-400 hover:border-red-700"
          >
            Delete
          </button>
        </article>
      ))}
    </section>
  );
}
