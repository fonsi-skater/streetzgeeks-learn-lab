"use client";

// Progress tracking:
//  - Guests: localStorage only
//  - Signed-in users: merged + synced to Supabase `progress` table

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const STORAGE_KEY = "sgll-progress";

function readLocal(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeLocal(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {}
}

export function useProgress() {
  const [completed, setCompleted] = useState<string[]>([]);
  const [userId, setUserId] = useState<string | null>(null);

  // Track auth state
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUserId(data.session?.user?.id ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserId(session?.user?.id ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  // Load progress: local immediately; when signed in, merge cloud rows on top
  useEffect(() => {
    let cancelled = false;
    const local = readLocal();
    setCompleted(local);
    if (!userId) return;

    (async () => {
      const { data, error } = await supabase
        .from("progress")
        .select("unit_id")
        .eq("user_id", userId);
      if (cancelled || error || !data) return;
      const merged = Array.from(
        new Set([...local, ...data.map((r: { unit_id: string }) => r.unit_id)])
      );
      if (!cancelled) setCompleted(merged);
      writeLocal(merged); // cache merged result locally too
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const toggle = async (id: string) => {
    // Optimistic local update for everyone (works offline / pre-login)
    const next = completed.includes(id)
      ? completed.filter((c) => c !== id)
      : [...completed, id];
    setCompleted(next);
    writeLocal(next);

    if (!userId) return;
    if (completed.includes(id)) {
      await supabase
        .from("progress")
        .delete()
        .match({ user_id: userId, unit_id: id });
    } else {
      await supabase.from("progress").upsert({ user_id: userId, unit_id: id });
    }
  };

  const moduleCompletion = (unitIds: string[]) =>
    unitIds.filter((id) => completed.includes(id)).length;

  return { completed, toggle, moduleCompletion };
}

export function CompleteButton({ unitId }: { unitId: string }) {
  const { completed, toggle } = useProgress();
  const done = completed.includes(unitId);
  return (
    <button
      onClick={() => toggle(unitId)}
      className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
        done
          ? "bg-calm-green text-white hover:bg-calm-green/90"
          : "border border-calm-greenline bg-calm-greenbg text-calm-green hover:bg-calm-greenline"
      }`}
    >
      {done ? "✓ Completed" : "Mark as complete"}
    </button>
  );
}