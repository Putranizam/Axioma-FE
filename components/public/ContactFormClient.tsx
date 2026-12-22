"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const RAW_ENV_BACKEND_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "").trim();
const BACKEND_URL = RAW_ENV_BACKEND_URL
  ? RAW_ENV_BACKEND_URL.replace(/\/+$/, "").replace(/\/api$/, "")
  : process.env.NODE_ENV === "development"
    ? "http://localhost:8000"
    : "https://axioma-be.onrender.com";

const CONTACT_TOPICS = [
  "Pertanyaan Umum",
  "Laporan Kendala / Bug",
  "Saran Fitur",
  "Privasi & Akun",
  "Kerja Sama",
] as const;

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  // Hidden honeypot anti-spam field
  const [website, setWebsite] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setErrorMsg("Mohon isi nama lengkap Anda (minimal 2 karakter).");
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setErrorMsg("Mohon masukkan alamat email yang valid agar kami dapat membalas.");
      return;
    }
    if (cleanMessage.length < 10) {
      setErrorMsg("Mohon tuliskan pesan atau pertanyaan Anda secara jelas (minimal 10 karakter).");
      return;
    }

    setIsSubmitting(true);
    try {
      const deviceInfo =
        typeof navigator !== "undefined"
          ? `ContactPage · ${navigator.userAgent.slice(0, 180)}`
          : "ContactPage";

      const res = await fetch(`${BACKEND_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject,
          message: cleanMessage,
          website,
          deviceInfo,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success === false) {
        throw new Error(
          (typeof data?.error === "string" && data.error) ||
            "Gagal mengirim pesan. Silakan coba lagi atau kirim email ke support@axiova.my.id."
        );
      }

      setSuccessMsg(
        (typeof data?.message === "string" && data.message) ||
          "Pesan Anda telah terkirim. Tim Axiova akan merespons dalam 1–2 hari kerja."
      );
      setName("");
      setEmail("");
      setMessage("");
      setSubject(CONTACT_TOPICS[0]);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Tidak dapat terhubung ke peladen. Anda tetap bisa menghubungi support@axiova.my.id."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="rounded-2xl border border-border-subtle bg-bg-elevated p-5 sm:p-6 space-y-4"
    >
      <div className="space-y-1">
        <h2
          id="contact-form-heading"
          className="text-lg font-semibold tracking-tight text-text-primary"
        >
          Kirim Pesan Langsung
        </h2>
        <p className="text-[13.5px] leading-relaxed text-text-muted">
          Isi formulir berikut untuk menghubungi tim Axiova secara langsung. Balasan akan dikirimkan
          ke alamat email yang Anda cantumkan.
        </p>
      </div>

      {successMsg && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.75} />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-[13.5px] text-red-600 dark:text-red-300"
        >
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {/* Honeypot anti-spam field (hidden from real users & screen readers) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website-hp">Website</label>
          <input
            id="contact-website-hp"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block text-xs font-medium text-text-secondary"
            >
              Nama Lengkap
            </label>
            <input
              id="contact-name"
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama Anda"
              className="w-full rounded-xl bg-bg-primary border border-border-subtle focus:border-border-strong px-3.5 py-2.5 text-[14px] text-text-primary placeholder:text-text-muted focus:outline-none transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-email"
              className="block text-xs font-medium text-text-secondary"
            >
              Alamat Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full rounded-xl bg-bg-primary border border-border-subtle focus:border-border-strong px-3.5 py-2.5 text-[14px] text-text-primary placeholder:text-text-muted focus:outline-none transition-colors"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-subject"
            className="block text-xs font-medium text-text-secondary"
          >
            Topik / Subjek
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full rounded-xl bg-bg-primary border border-border-subtle focus:border-border-strong px-3.5 py-2.5 text-[14px] text-text-primary focus:outline-none transition-colors"
          >
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-message"
            className="block text-xs font-medium text-text-secondary"
          >
            Pesan
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            maxLength={4000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tuliskan pertanyaan, saran fitur, atau detail kendala yang Anda alami..."
            className="w-full rounded-xl bg-bg-primary border border-border-subtle focus:border-border-strong px-3.5 py-2.5 text-[14px] leading-relaxed text-text-primary placeholder:text-text-muted focus:outline-none transition-colors resize-y"
          />
        </div>

        <div className="flex items-center justify-end pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 px-5 py-2.5 text-[13.5px] font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Mengirim...</span>
              </>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Kirim Pesan</span>
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
