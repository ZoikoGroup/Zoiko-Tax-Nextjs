"use client";

// Chatbot-scoped consent for the assistant's only optional storage: remembering
// the conversation across reloads. Under the Group Global Cookie Consent &
// Tracking Standard this is "Functional & Preferences" behaviour, so it is
// opt-in and deny-by-default, the choice is remembered and renewable, and it is
// withdrawable at any time. The essential chat never depends on it.
//
// Storing the preference itself is strictly necessary (the Standard requires a
// refusal to be remembered), so it needs no consent. Everything here fails
// closed: any read error resolves to "unset", which does not remember anything.

export type MemoryChoice = "unset" | "granted" | "declined";

const KEY = "zoiko.taxxon.consent.v1";
const SCHEMA = 1;
// Proposed six-month maximum before a fresh choice is taken (Standard §4).
const RENEWAL_MS = 1000 * 60 * 60 * 24 * 182;

interface Receipt {
  schema: number;
  choice: "granted" | "declined";
  at: string; // ISO, when chosen
  renewAt: string; // ISO, when a fresh choice is required
}

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Resolve the stored choice. No receipt, an unreadable or stale-schema receipt,
 * or an expired one all resolve to "unset" — i.e. deny-by-default: the
 * conversation is not remembered until the visitor opts in.
 */
export function readMemoryConsent(): MemoryChoice {
  const s = storage();
  if (!s) return "unset";
  try {
    const raw = s.getItem(KEY);
    if (!raw) return "unset";
    const r = JSON.parse(raw) as Receipt;
    if (!r || r.schema !== SCHEMA || (r.choice !== "granted" && r.choice !== "declined")) return "unset";
    const renew = Date.parse(r.renewAt);
    if (Number.isNaN(renew) || renew <= Date.now()) return "unset"; // expired -> fresh choice
    return r.choice;
  } catch {
    return "unset";
  }
}

export function writeMemoryConsent(choice: "granted" | "declined"): void {
  const s = storage();
  if (!s) return;
  try {
    const at = new Date();
    const receipt: Receipt = {
      schema: SCHEMA,
      choice,
      at: at.toISOString(),
      renewAt: new Date(at.getTime() + RENEWAL_MS).toISOString(),
    };
    s.setItem(KEY, JSON.stringify(receipt));
  } catch {
    // Quota or disabled storage: the choice simply is not remembered, and
    // deny-by-default keeps the conversation unsaved until opted in again.
  }
}

export function clearMemoryConsent(): void {
  const s = storage();
  if (!s) return;
  try {
    s.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
