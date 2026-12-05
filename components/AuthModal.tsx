"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { AxiovaLogoMark } from "./AxiovaLogoMark";
import {
  X,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User as UserIcon,
  Loader2,
  CircleAlert,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import {
  supabase,
  isSupabaseConfigured,
  SupabaseUser,
} from "../lib/supabaseClient";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (user: SupabaseUser, accessToken?: string) => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [tab, setTab] = useState<"signin" | "signup" | "magiclink">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isEmailLoading, setIsEmailLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successNotice, setSuccessNotice] = useState<string | null>(null);

  const modalRef = useRef<HTMLDivElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const googleTimeoutRef = useRef<number | null>(null);
  const googleStartedAtRef = useRef<number>(0);

  const clearGoogleTimer = useCallback(() => {
    if (typeof window !== "undefined" && googleTimeoutRef.current !== null) {
      window.clearTimeout(googleTimeoutRef.current);
      googleTimeoutRef.current = null;
    }
  }, []);

  const resetAuthStates = useCallback(() => {
    clearGoogleTimer();
    googleStartedAtRef.current = 0;
    setIsGoogleLoading(false);
    setIsEmailLoading(false);
    setError(null);
    setSuccessNotice(null);
  }, [clearGoogleTimer]);

  const handleCloseModal = useCallback(() => {
    resetAuthStates();
    onClose();
  }, [onClose, resetAuthStates]);

  // Reset all loading & alert states whenever modal opens or user switches tabs
  useEffect(() => {
    resetAuthStates();
    if (isOpen) {
      const timer = window.setTimeout(() => {
        emailInputRef.current?.focus();
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, tab, resetAuthStates]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      clearGoogleTimer();
    };
  }, [clearGoogleTimer]);

  // Always allow Escape to reset state & close modal cleanly
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleCloseModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleCloseModal]);

  // Recover immediately from browser Back button (bfcache `pageshow`), tab return (`visibilitychange`), or window `focus`
  useEffect(() => {
    const handlePageShow = () => {
      clearGoogleTimer();
      googleStartedAtRef.current = 0;
      setIsGoogleLoading(false);
      setIsEmailLoading(false);
    };

    const handleReturnToApp = () => {
      if (!isGoogleLoading) return;
      if (typeof document !== "undefined" && document.visibilityState === "hidden") {
        return;
      }
      // Allow brief grace window for initial redirect initiation before treating focus/visibility return as cancellation
      if (Date.now() - googleStartedAtRef.current >= 700) {
        clearGoogleTimer();
        googleStartedAtRef.current = 0;
        setIsGoogleLoading(false);
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("focus", handleReturnToApp);
    document.addEventListener("visibilitychange", handleReturnToApp);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("focus", handleReturnToApp);
      document.removeEventListener("visibilitychange", handleReturnToApp);
    };
  }, [isGoogleLoading, clearGoogleTimer]);

  if (!isOpen) return null;

  const configured = isSupabaseConfigured();
  const isAnyLoading = isGoogleLoading || isEmailLoading;

  const handleGoogleLogin = () => {
    if (isAnyLoading || !configured) return;
    clearGoogleTimer();
    googleStartedAtRef.current = Date.now();
    setIsGoogleLoading(true);
    setError(null);
    setSuccessNotice(null);

    try {
      const clientId =
        process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ||
        "664336778701-gqrpatehv6pvliigpdoilk7et8fo0cdi.apps.googleusercontent.com";
      const origin = typeof window !== "undefined" ? window.location.origin : "";
      const redirectUri = `${origin}/api/auth/google/callback`;

      // Nonce acak untuk OpenID Connect (karena Skip nonce checks sudah aktif di Supabase)
      const nonce =
        Math.random().toString(36).substring(2, 15) +
        Math.random().toString(36).substring(2, 15) +
        Date.now().toString(36);

      const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        response_type: "id_token",
        scope: "openid email profile",
        nonce: nonce,
        prompt: "select_account",
      });

      const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;

      // Safety fallback if navigation is blocked, offline, or cancelled by browser before leaving page
      googleTimeoutRef.current = window.setTimeout(() => {
        googleTimeoutRef.current = null;
        googleStartedAtRef.current = 0;
        setIsGoogleLoading(false);
      }, 5000);

      // Arahkan user langsung ke Google OAuth2 endpoint
      window.location.assign(googleAuthUrl);
    } catch (err: unknown) {
      clearGoogleTimer();
      googleStartedAtRef.current = 0;
      const msg = err instanceof Error ? err.message : "Gagal mengarahkan ke login Google.";
      setError(msg);
      setIsGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || isAnyLoading) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Silakan masukkan alamat email.");
      return;
    }

    if (tab === "signin" && !password) {
      setError("Silakan masukkan kata sandi.");
      return;
    }

    if (tab === "signup" && (!password || password.length < 6)) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }

    setIsEmailLoading(true);
    setError(null);
    setSuccessNotice(null);

    try {
      if (tab === "signin") {
        const { data, error: signInError } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });
        if (signInError) throw signInError;
        if (data.user) {
          setPassword("");
          setShowPassword(false);
          onSuccess?.(data.user, data.session?.access_token);
          handleCloseModal();
        }
      } else if (tab === "signup") {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: trimmedEmail,
          password,
          options: {
            data: {
              full_name: fullName.trim() || undefined,
            },
          },
        });
        if (signUpError) throw signUpError;
        if (data.session && data.user) {
          setPassword("");
          setShowPassword(false);
          onSuccess?.(data.user, data.session.access_token);
          handleCloseModal();
        } else {
          setSuccessNotice(
            "Tautan konfirmasi pendaftaran telah dikirim ke email Anda. Silakan periksa kotak masuk."
          );
        }
      } else if (tab === "magiclink") {
        const redirectTo = typeof window !== "undefined" ? window.location.origin : undefined;
        const { error: otpError } = await supabase.auth.signInWithOtp({
          email: trimmedEmail,
          options: {
            emailRedirectTo: redirectTo,
          },
        });
        if (otpError) throw otpError;
        setSuccessNotice(
          "Tautan masuk (Magic Link) telah dikirim ke email Anda! Buka tautan tersebut untuk masuk otomatis."
        );
      }
    } catch (err: unknown) {
      const rawMsg =
        err instanceof Error
          ? err.message
          : typeof (err as { message?: unknown })?.message === "string"
            ? String((err as { message: string }).message)
            : "Terjadi kesalahan saat autentikasi.";
      const lower = rawMsg.toLowerCase();
      if (lower.includes("invalid login credentials")) {
        setError("Email atau kata sandi tidak sesuai. Silakan periksa kembali.");
      } else if (lower.includes("email not confirmed")) {
        setError("Alamat email belum dikonfirmasi. Silakan periksa kotak masuk email Anda.");
      } else if (lower.includes("user already registered")) {
        setError("Email ini sudah terdaftar. Silakan pilih tab 'Masuk'.");
      } else if (lower.includes("too many requests") || lower.includes("rate limit")) {
        setError("Terlalu banyak percobaan masuk. Silakan tunggu sebentar lalu coba lagi.");
      } else if (lower.includes("failed to fetch") || lower.includes("network")) {
        setError("Gagal terhubung ke layanan autentikasi. Periksa koneksi internet Anda.");
      } else {
        setError(rawMsg);
      }
    } finally {
      setIsEmailLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 w-full h-[var(--app-height,100dvh)] max-w-none max-h-none m-0 p-0 md:p-6 z-50 flex items-stretch md:items-center justify-center bg-[#f9f9f8] dark:bg-[#0e0e10] md:bg-black/70 md:dark:bg-black/70 overflow-hidden animate-backdrop font-sans"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleCloseModal();
      }}
    >
      <div
        ref={modalRef}
        className="fixed inset-0 w-full h-[var(--app-height,100dvh)] max-w-none max-h-none m-0 rounded-none border-0 overflow-hidden md:static md:w-full md:h-auto md:max-h-[90dvh] bg-[#f9f9f8] dark:bg-[#0e0e10] md:max-w-[420px] md:mx-auto md:my-auto md:rounded-2xl md:bg-white md:dark:bg-[#161618] md:border md:border-zinc-200/80 md:dark:border-white/[0.08] md:shadow-2xl md:p-6 flex flex-col focus:outline-none animate-modal-pop text-text-primary"
      >
        {/* Header (solid opaque, aman di bawah status bar / Dynamic Island) */}
        <div className="relative z-30 shrink-0 flex items-start justify-between gap-3 pt-[max(0.875rem,env(safe-area-inset-top))] pb-3 px-4 md:p-0 md:pb-5 bg-[#f9f9f8] dark:bg-[#0e0e10] md:bg-white md:dark:bg-[#161618] border-b border-zinc-200/80 dark:border-white/[0.08] md:border-b-0">
          <div className="flex items-center gap-3 min-w-0">
            <AxiovaLogoMark className="w-8 h-8 shrink-0" />
            <div className="min-w-0">
              <h2 id="auth-modal-title" className="font-heading text-[18px] font-semibold text-zinc-900 dark:text-zinc-100 tracking-[-0.015em] leading-snug">
                {tab === "signin" ? "Masuk ke Axiova" : tab === "signup" ? "Buat Akun Axiova" : "Masuk Tanpa Sandi"}
              </h2>
              <p className="text-[13px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                Simpan riwayat percakapan di cloud dengan aman
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Tutup modal masuk"
            className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content + Footer Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-auto px-4 md:px-0 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:pb-0 space-y-4">
          <div className="space-y-4">
          {!configured && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 dark:bg-amber-500/10 dark:border-amber-500/30 dark:text-amber-400 flex items-start gap-2.5"
            >
              <CircleAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Kredensial Supabase Belum Terhubung</p>
                <p className="text-[11px] mt-0.5 text-zinc-600 dark:text-zinc-400">
                  Atur <code className="text-amber-900 dark:text-amber-300">NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
                  <code className="text-amber-900 dark:text-amber-300">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di environment frontend untuk mengaktifkan login cloud.
                </p>
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 dark:bg-red-500/10 dark:border-red-500/30 dark:text-red-400 flex items-start gap-2 animate-shake"
            >
              <CircleAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="flex-1 leading-relaxed">{error}</span>
            </div>
          )}

          {successNotice && (
            <div
              role="status"
              className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-400 flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span className="flex-1 leading-relaxed">{successNotice}</span>
            </div>
          )}

          {/* Google Sign In Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isAnyLoading || !configured}
            className="w-full h-12 rounded-2xl bg-bg-surface hover:bg-bg-subtle dark:bg-[#1e1f22] dark:hover:bg-[#27282b] text-text-primary dark:text-white border border-border-subtle dark:border-white/[0.06] text-[14.5px] font-medium flex items-center justify-center gap-3 transition-all cursor-pointer shadow-xs active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGoogleLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>Menghubungkan ke Google…</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Lanjutkan dengan Google</span>
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-1" aria-hidden="true">
            <div className="flex-1 h-px bg-border-subtle dark:bg-white/[0.06]" />
            <span className="text-[11px] text-text-muted uppercase tracking-wider">atau dengan email</span>
            <div className="flex-1 h-px bg-border-subtle dark:bg-white/[0.06]" />
          </div>

          {/* Navigation Tabs */}
          <div className="flex rounded-xl bg-bg-surface dark:bg-[#18181b] p-1 border border-border-subtle dark:border-white/[0.04] text-xs font-medium">
            <button
              type="button"
              onClick={() => {
                setTab("signin");
                setError(null);
              }}
              className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                tab === "signin"
                  ? "bg-bg-elevated text-text-primary dark:bg-[#27272a] dark:text-white shadow-sm font-medium"
                  : "text-text-muted dark:text-zinc-400 hover:text-text-primary dark:hover:text-zinc-200"
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("signup");
                setError(null);
              }}
              className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                tab === "signup"
                  ? "bg-bg-elevated text-text-primary dark:bg-[#27272a] dark:text-white shadow-sm font-medium"
                  : "text-text-muted dark:text-zinc-400 hover:text-text-primary dark:hover:text-zinc-200"
              }`}
            >
              Daftar
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("magiclink");
                setError(null);
              }}
              className={`flex-1 py-1.5 rounded-lg transition-all cursor-pointer ${
                tab === "magiclink"
                  ? "bg-bg-elevated text-text-primary dark:bg-[#27272a] dark:text-white shadow-sm font-medium"
                  : "text-text-muted dark:text-zinc-400 hover:text-text-primary dark:hover:text-zinc-200"
              }`}
            >
              Magic Link
            </button>
          </div>

          {/* Email Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {tab === "signup" && (
              <div className="space-y-1">
                <label className="text-xs font-medium text-text-secondary">Nama Lengkap</label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nama Anda"
                    disabled={isEmailLoading}
                    className="w-full h-11 pl-9 pr-3.5 rounded-xl bg-bg-surface dark:bg-[#18181b] border border-border-subtle dark:border-white/[0.06] text-text-primary dark:text-white text-base md:text-sm placeholder:text-text-muted dark:placeholder:text-zinc-500 focus:outline-none focus:border-border-strong dark:focus:border-white/20 transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-medium text-text-secondary">Alamat Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={emailInputRef}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  disabled={isEmailLoading}
                  autoComplete="email"
                  className="w-full h-11 pl-9 pr-3.5 rounded-xl bg-bg-surface dark:bg-[#18181b] border border-border-subtle dark:border-white/[0.06] text-text-primary dark:text-white text-base md:text-sm placeholder:text-text-muted dark:placeholder:text-zinc-500 focus:outline-none focus:border-border-strong dark:focus:border-white/20 transition-all"
                />
              </div>
            </div>

            {tab !== "magiclink" && (
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-text-secondary">Kata Sandi</label>
                  {tab === "signin" && (
                    <button
                      type="button"
                      onClick={() => setTab("magiclink")}
                      className="text-[11px] text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors cursor-pointer"
                    >
                      Lupa sandi?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={tab === "signup" ? "Minimal 6 karakter" : "••••••••"}
                    disabled={isEmailLoading}
                    minLength={tab === "signup" ? 6 : undefined}
                    autoComplete={tab === "signup" ? "new-password" : "current-password"}
                    className="w-full h-11 pl-9 pr-10 rounded-xl bg-bg-surface dark:bg-[#18181b] border border-border-subtle dark:border-white/[0.06] text-text-primary dark:text-white text-base md:text-sm placeholder:text-text-muted dark:placeholder:text-zinc-500 focus:outline-none focus:border-border-strong dark:focus:border-white/20 transition-all"
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" strokeWidth={1.75} />
                    ) : (
                      <Eye className="w-4 h-4" strokeWidth={1.75} />
                    )}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isAnyLoading || !configured}
              className="w-full h-11 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 font-medium text-[14.5px] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {isEmailLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Memproses…</span>
                </>
              ) : tab === "signin" ? (
                <>
                  <span>Masuk</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : tab === "signup" ? (
                <>
                  <span>Daftar Akun</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Kirim Tautan Masuk</span>
                  <Mail className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
          </div>

          {/* Footer info */}
          <div className="pt-4 mt-5 border-t border-border-subtle dark:border-white/[0.06] text-center">
            <p className="text-[12px] text-text-muted">
              Tetap ingin menggunakan tanpa akun?{" "}
              <button
                type="button"
                onClick={handleCloseModal}
                className="text-zinc-900 dark:text-zinc-100 underline underline-offset-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer font-medium"
              >
                Lanjutkan sebagai Tamu
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

