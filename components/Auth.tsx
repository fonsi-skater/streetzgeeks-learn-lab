"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export function AuthButton() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUserEmail(data.session?.user?.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const signIn = async () => {
    setLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "github",
      options: { redirectTo: window.location.origin },
    });
    setLoading(false);
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  if (!userEmail) {
    return (
      <button
        onClick={signIn}
        disabled={loading}
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium hover:border-slate-500"
      >
        {loading ? "…" : "Sign in with GitHub"}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="hidden text-slate-600 sm:inline">{userEmail}</span>
      <button
        onClick={signOut}
        className="rounded-lg bg-slate-100 px-3 py-1.5 font-medium hover:bg-slate-200"
      >
        Sign out
      </button>
    </div>
  );
}