// Consent-gated conversation persistence for the public assistant. Remembering
// a transcript across reloads is an optional "Functional & Preferences" feature
// under the Group Cookie Consent Standard, not an essential one: it runs only
// when the visitor has granted Functional consent, stores nothing by default,
// and is cleared the moment that consent is withdrawn.
//
// Only display history is kept (visitor lines, assistant answers, notes). The
// opaque server session id is deliberately not persisted: public sessions are
// short-lived and anonymous, so a returning visitor simply starts a fresh one.

"use client";

import type { Item } from "@/components/taxxon/useTaxxonChat";

const KEY = "zoiko.taxxon.transcript.v1";
const SCHEMA = 1;
const MAX_ITEMS = 40;

interface Stored {
  v: number;
  items: Item[];
}

/** Only serialisable, display-only turns are persisted; transient error turns
 *  (which carry non-serialisable retry handlers) are never written. */
function persistable(items: Item[]): Item[] {
  return items.filter((i) => i.kind === "visitor" || i.kind === "assistant" || i.kind === "note").slice(-MAX_ITEMS);
}

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function loadTranscript(): Item[] | null {
  const s = storage();
  if (!s) return null;
  try {
    const raw = s.getItem(KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    const data = parsed as Stored;
    if (data.v !== SCHEMA || !Array.isArray(data.items)) return null;
    return persistable(data.items);
  } catch {
    return null;
  }
}

export function saveTranscript(items: Item[]): void {
  const s = storage();
  if (!s) return;
  const kept = persistable(items);
  try {
    if (kept.length === 0) {
      s.removeItem(KEY);
      return;
    }
    s.setItem(KEY, JSON.stringify({ v: SCHEMA, items: kept } satisfies Stored));
  } catch {
    // Quota or disabled storage: the transcript is simply not remembered.
  }
}

export function clearTranscript(): void {
  const s = storage();
  if (!s) return;
  try {
    s.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
