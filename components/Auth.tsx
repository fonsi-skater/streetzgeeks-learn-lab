"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Mode = "signin" | "signup" | "magic";

const modeLabels: Record<Mode, string> = {
  signin: "Sign in",
  signup: "Create account",
  magic: "Magic link",
};

export function AuthButton() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUserEmail(data.session?.user?.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
      if (session) {
        setOpen(false);
        reset();
      }
    });
    return () => sub.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = () => {
    setEmail("");
    setPassword("");
    setError(null);
    setMessage(null);
    setLoading(false);
  };

  const close = () => {
    setOpen(false);
    reset();
  };

  const submitEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);

    const redirectTo = `${window.location.origin}`;

    if (mode === "magic") {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: redirectTo },
      });
      if (error) setError(error.message);
      else
        setMessage(
          "Check your inbox — we sent you a sign-in link. It expires in 1 hour."
        );
      setLoading(false);
      return;
    }

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: redirectTo },
      });
      if (error) {
        setError(error.message);
      } else {
        setMessage(
          "Account created! If email confirmation is required, check your inbox to verify before signing in."
        );
        setMode("signin");
      }
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) setError(error.message);
    setLoading(false);
  };

  const signInWithGithub = async () => {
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
      <>
        <button
          onClick={() => setOpen(true)}
          className="rounded-lg border border-primary-200 bg-white px-3 py-1.5 text-sm font-medium text-primary-700 hover:border-primary-500 hover:text-primary-800"
        >
          Sign in
        </button>

        {open && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-900/40 p-4 backdrop-blur-sm"
            onClick={close}
          >
            <div
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-bold text-navy-900">
                  {modeLabels[mode]}
                </h2>
                <button
                  onClick={close}
                  className="text-navy-700/60 hover:text-navy-900"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={submitEmail} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-primary-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500"
                  autoComplete="email"
                />

                {mode !== "magic" && (
                  <input
                    type="password"
                    required
                    minLength={6}
                    placeholder="Password (min. 6 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-primary-200 px-3 py-2.5 text-sm outline-none focus:border-primary-500"
                    autoComplete={
                      mode === "signup" ? "new-password" : "current-password"
                    }
                  />
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-primary-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-primary-700 disabled:opacity-60"
                >
                  {loading
                    ? "…"
                    : mode === "signup"
                      ? "Create account"
                      : mode === "magic"
                        ? "Email me a sign-in link"
                        : "Sign in"}
                </button>
              </form>

              {error && (
                <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}
              {message && (
                <p className="mt-3 rounded-lg bg-calm-greenbg px-3 py-2 text-xs text-calm-green">
                  {message}
                </p>
              )}

              <div className="my-4 flex items-center gap-3 text-xs text-navy-700/50">
                <span className="h-px flex-1 bg-primary-100" />
                or
                <span className="h-px flex-1 bg-primary-100" />
              </div>

              <button
                onClick={signInWithGithub}
                disabled={loading}
                className="w-full rounded-lg border border-primary-200 px-3 py-2.5 text-sm font-medium text-navy-900 hover:border-primary-500 disabled:opacity-60"
              >
                Continue with GitHub
              </button>

              <div className="mt-4 flex flex-wrap justify-center gap-x-3 text-xs">
                {mode !== "signin" && (
                  <button
                    onClick={() => {
                      setMode("signin");
                      setError(null);
                      setMessage(null);
                    }}
                    className="text-primary-600 hover:underline"
                  >
                    Sign in with password
                  </button>
                )}
                {mode !== "signup" && (
                  <button
                    onClick={() => {
                      setMode("signup");
                      setError(null);
                      setMessage(null);
                    }}
                    className="text-primary-600 hover:underline"
                  >
                    Create account
                  </button>
                )}
                {mode !== "magic" && (
                  <button
                    onClick={() => {
                      setMode("magic");
                      setError(null);
                      setMessage(null);
                    }}
                    className="text-primary-600 hover:underline"
                  >
                    Magic link
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="hidden text-navy-700 sm:inline">{userEmail}</span>
      <button
        onClick={signOut}
        className="rounded-lg bg-mist px-3 py-1.5 font-medium text-navy-700 hover:bg-primary-100"
      >
        Sign out
      </button>
    </div>
  );
}
