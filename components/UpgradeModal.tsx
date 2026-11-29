"use client";

import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { X, Check, ArrowRight, Clock } from "lucide-react";
import {
  formatQuotaResetLabel,
  formatTokenNumber,
  formatUsagePercentLabel,
} from "@/constants/appInfo";

export { formatQuotaResetLabel };

export interface QuotaModelWeights {
  omni?: number;
  pro?: number;
  architect?: number;
  media?: number;
}

export interface QuotaTopupPack {
  id: string;
  tokens: number;
  label: string;
  priceIdr: number;
  priceLabel: string;
}

export interface QuotaTierDefinition {
  id?: string;
  name?: string;
  priceIdr?: number;
  priceLabel?: string;
  billingCycle?: string;
  tokens?: number;
  description?: string;
  highlights?: readonly string[];
}

export interface QuotaBucketInfo {
  used: number;
  limit: number | null;
  remaining: number | null;
}

export interface QuotaModalInfo {
  tier?: "super_admin" | "user" | "guest";
  isAdmin?: boolean;
  isUnlimited?: boolean;
  tokens?: QuotaBucketInfo;
  images?: QuotaBucketInfo;
  videos?: QuotaBucketInfo;
  plan?: "free" | "pro";
  unit?: "token";
  dailyLimit?: number;
  usedTokens?: number;
  remainingTokens?: number;
  bonusTokens?: number;
  usagePercent?: number;
  promptTokensUsed?: number;
  completionTokensUsed?: number;
  requiredTokens?: number;
  minTokensToStart?: number;
  mediaTokenCost?: number;
  resetAt?: string;
  expiresAt?: string;
  message?: string;
  triggeredByLimit?: boolean;
  weights?: QuotaModelWeights;
  tiers?: {
    free?: QuotaTierDefinition;
    pro?: QuotaTierDefinition;
    topup?: QuotaTierDefinition;
  };
  topupPacks?: readonly QuotaTopupPack[];
}

export function formatCompactTokensId(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  if (safe >= 1_000_000) {
    const jt = safe / 1_000_000;
    const str = Number.isInteger(jt) ? String(jt) : jt.toFixed(1).replace(/\.0$/, "").replace(".", ",");
    return `${str}jt`;
  }
  if (safe >= 1_000) {
    const rb = safe / 1_000;
    const str = Number.isInteger(rb) ? String(rb) : rb.toFixed(1).replace(/\.0$/, "").replace(".", ",");
    return `${str}rb`;
  }
  return safe.toLocaleString("id-ID");
}

export function formatIdrCurrency(amount: number): string {
  return `Rp ${Math.max(0, Math.round(amount)).toLocaleString("id-ID")}`;
}

function formatMultiplier(val: number): string {
  return Number.isInteger(val) ? `${val}×` : `${String(val).replace(".", ",")}×`;
}

export interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  quotaInfo: QuotaModalInfo | null;
  onSwitchToOmni: () => void;
  triggerReason?: "manual" | "quota_exceeded";
}

const FALLBACK_FREE_BENEFITS = [
  "Kuota token harian otomatis reset pukul 00.00 WIB",
  "Akses model AI cepat & responsif",
  "Riwayat percakapan tersimpan aman",
] as const;

const FALLBACK_PRO_BENEFITS = [
  "Kuota token harian 10× lebih besar",
  "Akses semua model AI premium (coding & analisis mendalam)",
  "Upload dokumen & gambar lebih leluasa",
  "Prioritas kecepatan respons",
] as const;

export function UpgradeModal({
  isOpen,
  onClose,
  quotaInfo,
  onSwitchToOmni,
  triggerReason,
}: UpgradeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const isProPlan = quotaInfo?.plan === "pro";
  const isQuotaLoaded = Boolean(
    quotaInfo &&
      (typeof quotaInfo.remainingTokens === "number" ||
        typeof quotaInfo.dailyLimit === "number")
  );
  const effectiveTriggerReason: "manual" | "quota_exceeded" =
    triggerReason ?? (quotaInfo?.triggeredByLimit ? "quota_exceeded" : "manual");
  const isLimitTriggered = effectiveTriggerReason === "quota_exceeded";

  const dailyLimit =
    typeof quotaInfo?.dailyLimit === "number" &&
    Number.isFinite(quotaInfo.dailyLimit) &&
    quotaInfo.dailyLimit > 0
      ? Math.round(quotaInfo.dailyLimit)
      : 0;
  const usedTokens =
    typeof quotaInfo?.usedTokens === "number" && Number.isFinite(quotaInfo.usedTokens)
      ? Math.max(0, Math.round(quotaInfo.usedTokens))
      : 0;
  const remainingTokens =
    typeof quotaInfo?.remainingTokens === "number" && Number.isFinite(quotaInfo.remainingTokens)
      ? Math.max(0, Math.round(quotaInfo.remainingTokens))
      : Math.max(0, dailyLimit - usedTokens);
  const bonusTokens =
    typeof quotaInfo?.bonusTokens === "number" && Number.isFinite(quotaInfo.bonusTokens)
      ? Math.max(0, Math.round(quotaInfo.bonusTokens))
      : 0;
  const dailyRemaining = Math.max(0, dailyLimit - usedTokens);
  const usagePercent =
    typeof quotaInfo?.usagePercent === "number" && Number.isFinite(quotaInfo.usagePercent)
      ? Math.min(100, Math.max(0, quotaInfo.usagePercent))
      : dailyLimit > 0
        ? Math.min(100, Math.max(0, (usedTokens / dailyLimit) * 100))
        : 0;

  const minTokensToStart =
    typeof quotaInfo?.minTokensToStart === "number" && Number.isFinite(quotaInfo.minTokensToStart)
      ? quotaInfo.minTokensToStart
      : 250;
  const mediaTokenCost =
    typeof quotaInfo?.mediaTokenCost === "number" && Number.isFinite(quotaInfo.mediaTokenCost)
      ? quotaInfo.mediaTokenCost
      : undefined;

  const omniWeight = quotaInfo?.weights?.omni;
  const proWeight = quotaInfo?.weights?.pro;
  const architectWeight = quotaInfo?.weights?.architect;

  const weightSummaryParts: string[] = [];
  if (typeof omniWeight === "number") weightSummaryParts.push(`Omni ${formatMultiplier(omniWeight)}`);
  if (typeof proWeight === "number") weightSummaryParts.push(`Pro ${formatMultiplier(proWeight)}`);
  if (typeof architectWeight === "number") {
    weightSummaryParts.push(`Architect ${formatMultiplier(architectWeight)}`);
  }
  if (typeof mediaTokenCost === "number") {
    weightSummaryParts.push(`Media ${formatTokenNumber(mediaTokenCost)} token`);
  }
  const weightSummaryText =
    weightSummaryParts.length > 0 ? `Bobot token: ${weightSummaryParts.join(" · ")}` : null;

  const resetTimeLabel = formatQuotaResetLabel(quotaInfo?.resetAt);

  const freeTier = quotaInfo?.tiers?.free;
  const proTier = quotaInfo?.tiers?.pro;

  const freeTierName = freeTier?.name || "Axioma Gratis";
  const freeTierPrice =
    typeof freeTier?.priceIdr === "number" ? formatIdrCurrency(freeTier.priceIdr) : "Rp 0";
  const freeBenefitsList =
    Array.isArray(freeTier?.highlights) && freeTier.highlights.length > 0
      ? freeTier.highlights
      : FALLBACK_FREE_BENEFITS;

  const proTierName = proTier?.name || "Axioma Pro";
  const proTierPrice =
    typeof proTier?.priceIdr === "number" ? formatIdrCurrency(proTier.priceIdr) : "Rp 49.000";
  const proBenefitsList =
    Array.isArray(proTier?.highlights) && proTier.highlights.length > 0
      ? proTier.highlights
      : FALLBACK_PRO_BENEFITS;

  const dynamicTopupOptions: readonly QuotaTopupPack[] =
    Array.isArray(quotaInfo?.topupPacks) && quotaInfo.topupPacks.length > 0
      ? quotaInfo.topupPacks
      : [];

  // Allow switching to lightweight text chat if user hit a high media requirement while still having text tokens
  const canContinueWithOmni =
    isLimitTriggered &&
    remainingTokens >= minTokensToStart &&
    typeof quotaInfo?.requiredTokens === "number" &&
    quotaInfo.requiredTokens > minTokensToStart;

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  const modalTitle = isLimitTriggered
    ? "Kuota Token Harian Tercapai"
    : "Paket & Langganan Axioma";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-[125] w-full h-[var(--app-height,100dvh)] max-w-none max-h-none m-0 p-0 md:p-4 flex items-stretch md:items-center justify-center bg-[#f9f9f8] dark:bg-[#0e0e10] md:bg-black/50 md:dark:bg-black/75 md:backdrop-blur-xs text-zinc-900 dark:text-zinc-100 font-sans overflow-hidden"
    >
      <div className="w-full h-[var(--app-height,100dvh)] max-w-none max-h-none m-0 rounded-none border-0 md:h-auto md:max-w-[680px] md:max-h-[90dvh] overflow-y-auto overscroll-contain [-webkit-overflow-scrolling:touch] flex flex-col md:rounded-2xl md:border md:border-zinc-200/80 md:dark:border-white/[0.08] bg-[#f9f9f8] dark:bg-[#0e0e10] md:bg-white md:dark:bg-[#141416] md:shadow-2xl">
        {/* Header */}
        <header className="sticky top-0 z-10 shrink-0 flex items-start justify-between gap-3 sm:gap-4 border-b border-zinc-200/80 dark:border-white/[0.08] bg-[#f9f9f8] dark:bg-[#0e0e10] md:bg-white md:dark:bg-[#141416] pt-[max(0.875rem,env(safe-area-inset-top))] pb-3.5 px-4 md:px-6 md:py-5">
          <div className="min-w-0 flex-1">
            <h2
              id="upgrade-modal-title"
              className="text-[18px] sm:text-[19px] font-semibold tracking-tight text-zinc-950 dark:text-white"
            >
              {modalTitle}
            </h2>

            {isLimitTriggered && (
              <p className="mt-1 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                {quotaInfo?.message || "Kuota token harian Anda telah habis."} Reset otomatis{" "}
                {resetTimeLabel}.
              </p>
            )}

            {!isQuotaLoaded ? (
              <p className="mt-1 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400 animate-pulse">
                Memuat kuota token harian...
              </p>
            ) : bonusTokens > 0 ? (
              <div className="mt-2 flex flex-col sm:flex-row sm:flex-wrap gap-1.5 sm:gap-2">
                <div className="inline-flex items-baseline flex-wrap gap-x-1.5 rounded-lg border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] px-2.5 py-1 text-[12px]">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">
                    Kuota Harian: {formatTokenNumber(dailyRemaining)} /{" "}
                    {formatTokenNumber(dailyLimit)} token
                  </span>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    ({formatUsagePercentLabel(usagePercent)} terpakai)
                  </span>
                </div>
                <div className="inline-flex items-baseline flex-wrap gap-x-1.5 rounded-lg border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] px-2.5 py-1 text-[12px]">
                  <span className="font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">
                    Token Bonus: +{formatTokenNumber(bonusTokens)} token
                  </span>
                  <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    (Aktif selamanya)
                  </span>
                </div>
              </div>
            ) : (
              !isLimitTriggered && (
                <p className="mt-1 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                  <span className="font-medium text-zinc-800 dark:text-zinc-200 tabular-nums">
                    Sisa Token Hari Ini: {formatTokenNumber(remainingTokens)} /{" "}
                    {formatTokenNumber(dailyLimit)} token
                  </span>{" "}
                  <span>
                    ({formatUsagePercentLabel(usagePercent)} terpakai · Reset {resetTimeLabel})
                  </span>
                </p>
              )
            )}

            {weightSummaryText && (
              <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                {weightSummaryText}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela paket dan langganan"
            className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white flex items-center justify-center transition-colors active:scale-95 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </header>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-5">
          {/* 2 Main Plan Cards: Free & Pro */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Kartu 1: Paket Free */}
            <div className="min-w-0 flex flex-col justify-between rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#111113] p-4 sm:p-5 shadow-[0_1px_4px_rgba(0,0,0,0.02)] dark:shadow-none">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[15.5px] font-semibold text-zinc-950 dark:text-white">
                    {freeTierName}
                  </h3>
                  {!isProPlan && (
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 shrink-0">
                      Paket Aktif
                    </span>
                  )}
                </div>

                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-[24px] font-semibold tracking-tight text-zinc-950 dark:text-white tabular-nums">
                    {freeTierPrice}
                  </span>
                  <span className="text-[12.5px] text-zinc-500 dark:text-zinc-400">
                    / selamanya
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {freeBenefitsList.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-[12.5px] leading-snug text-zinc-600 dark:text-zinc-300"
                    >
                      <Check
                        className="w-3.5 h-3.5 mt-0.5 shrink-0 text-zinc-700 dark:text-zinc-300"
                        strokeWidth={1.5}
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                disabled
                aria-disabled="true"
                className="mt-5 w-full h-10 rounded-xl bg-zinc-100 text-zinc-700 border border-zinc-200/90 dark:bg-white/[0.08] dark:text-zinc-200 dark:border-white/15 text-[13.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-default select-none"
              >
                {!isProPlan ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    <span>Paket Aktif</span>
                  </>
                ) : (
                  <span>Paket Dasar</span>
                )}
              </button>
            </div>

            {/* Kartu 2: Paket Pro */}
            <div className="min-w-0 flex flex-col justify-between rounded-2xl border border-zinc-900/20 dark:border-white/20 bg-white dark:bg-[#111113] p-4 sm:p-5 shadow-[0_1px_4px_rgba(0,0,0,0.03)] dark:shadow-none">
              <div>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="text-[15.5px] font-semibold text-zinc-950 dark:text-white">
                    {proTierName}
                  </h3>
                  <span className="text-[10.5px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700 border border-zinc-200 dark:bg-white/[0.08] dark:text-zinc-200 dark:border-white/10 shrink-0">
                    Harga Perkenalan
                  </span>
                </div>

                <div className="mt-3 space-y-0.5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-[24px] font-semibold tracking-tight text-zinc-950 dark:text-white tabular-nums">
                      {proTierPrice}
                    </span>
                    <span className="text-[12.5px] text-zinc-500 dark:text-zinc-400">
                      / bulan
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {proBenefitsList.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2 text-[12.5px] leading-snug text-zinc-600 dark:text-zinc-300"
                    >
                      <Check
                        className="w-3.5 h-3.5 mt-0.5 shrink-0 text-zinc-900 dark:text-zinc-100"
                        strokeWidth={1.5}
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {isProPlan ? (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="mt-5 w-full h-10 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 text-[13.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-default select-none"
                >
                  <Check className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>Paket Aktif</span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="mt-5 w-full h-10 rounded-xl bg-zinc-100 text-zinc-500 border border-zinc-200/90 dark:bg-white/[0.06] dark:text-zinc-400 dark:border-white/10 text-[13.5px] font-medium inline-flex items-center justify-center cursor-not-allowed select-none"
                >
                  <span>Segera Hadir</span>
                </button>
              )}
            </div>
          </div>

          {/* Bagian Tambahan: Top-Up Token Ekstra (dinamis dari backend topupPacks) */}
          {dynamicTopupOptions.length > 0 && (
            <section className="rounded-2xl border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.02] p-4 sm:p-5 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="text-[14.5px] font-semibold text-zinc-950 dark:text-white">
                  Top-Up Token Ekstra
                </h3>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Sekali Beli, Masa Aktif Selamanya
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dynamicTopupOptions.map((option) => (
                  <div
                    key={option.id}
                    className="min-w-0 flex items-center justify-between gap-3 rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-white dark:bg-[#111113] px-3.5 py-3"
                  >
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-zinc-950 dark:text-white tabular-nums">
                        {option.label}
                      </div>
                      <div className="text-[12.5px] text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {option.priceLabel || formatIdrCurrency(option.priceIdr)}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      className="shrink-0 h-8 px-3 rounded-lg bg-zinc-100 text-zinc-500 border border-zinc-200/90 dark:bg-white/[0.06] dark:text-zinc-400 dark:border-white/10 text-xs font-medium inline-flex items-center justify-center cursor-not-allowed select-none"
                    >
                      Segera Hadir
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Keterangan Integrasi Pembayaran */}
          <p className="text-center text-xs leading-relaxed text-zinc-500 dark:text-zinc-400 px-1">
            Pembayaran otomatis sedang dalam tahap integrasi dan akan segera hadir. Gunakan kuota
            token harian Anda sementara waktu.
          </p>
        </div>

        {/* Footer */}
        <footer className="shrink-0 border-t border-zinc-200/80 dark:border-white/[0.08] bg-[#f9f9f8] dark:bg-[#0e0e10] md:bg-white md:dark:bg-[#141416] px-4 md:px-6 pt-3.5 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
          <div className="inline-flex items-center gap-1.5 text-[12px] text-zinc-500 dark:text-zinc-400">
            <Clock className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            <span>Kuota token direset otomatis setiap hari {resetTimeLabel}</span>
          </div>

          {canContinueWithOmni && (
            <button
              type="button"
              onClick={() => {
                onSwitchToOmni();
                onClose();
              }}
              className="inline-flex items-center justify-center sm:justify-end gap-1.5 text-[12.5px] font-medium text-zinc-800 hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white py-1.5 px-3 rounded-lg bg-zinc-100 hover:bg-zinc-200/80 dark:bg-white/[0.06] dark:hover:bg-white/[0.1] transition-colors cursor-pointer active:scale-[0.98]"
            >
              <span>Lanjut chat teks dengan Axioma Omni</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
            </button>
          )}
        </footer>
      </div>
    </div>,
    document.body
  );
}
