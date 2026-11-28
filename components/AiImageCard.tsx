"use client";

import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { Download, Eye, Palette, Loader2, CircleAlert, RotateCw } from "lucide-react";

interface AiImageCardProps {
  src: string;
  alt: string;
  title?: string;
  onOpenLightbox?: (url: string, name: string) => void;
}

const RAW_COMMAND_OR_PARTICLE_ONLY = new Set([
  "dong", "donk", "ya", "yuk", "nih", "deh", "sih", "lah", "coba", "tolong", "please",
  "gambar", "foto", "image", "photo", "visual", "buatkan", "bikinin", "buatin",
]);

function sanitizeVisualPrompt(raw: string): string {
  const cleaned = (raw || "")
    .replace(/[\u0000-\u001f\u007f\[\]]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned || "detailed visual scene";
}

/**
 * Formats a clean, concise 2–5 word title for the bottom-left card label and Lightbox header,
 * guarding against raw user command sentences or leftover particles ("dong") from older history rows.
 */
export function formatCleanMediaTitle(rawTitle?: string, fallbackLabel = "Visual Studio"): string {
  const cleaned = (rawTitle || "")
    .replace(/^video:\s*/i, "")
    .replace(/[\u0000-\u001f\u007f\[\]#*_`]+/g, " ")
    .replace(/^["'«»“”]+|["'«»“”]+$/g, "")
    .replace(
      /^(?:tolong\s+|coba\s+|please\s+)?(?:buatkan|buatin|bikin|bikinin|gambarkan|gambarin|lukiskan|fotokan|desainkan|generate|create|draw|make)\s+(?:saya\s+|aku\s+|gue\s+|me\s+|dong\s+)?(?:sebuah\s+|satu\s+|a\s+|an\s+)?(?:gambar|foto|ilustrasi|lukisan|visual|image|photo|picture)?\s*(?:tentang\s+|bertema\s+|of\s+)?/i,
      ""
    )
    .replace(/\b(dong|donk|yuk|yaa?|nih|deh|please|plis)\s*$/i, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned || RAW_COMMAND_OR_PARTICLE_ONLY.has(cleaned.toLowerCase())) {
    return fallbackLabel;
  }

  const words = cleaned.split(/\s+/);
  const capped = words.length > 6 ? words.slice(0, 5).join(" ") : cleaned;
  return capped.charAt(0).toUpperCase() + capped.slice(1);
}

function hashPromptSeed(input: string): string {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return String(Math.abs(h) || 100001);
}

function cleanRawImageUrl(rawUrl: string): string {
  let cleaned = (rawUrl || "").trim().replace(/^['"`]+|['"`]+$/g, "");
  if (cleaned.startsWith("http") || cleaned.startsWith("/api/image")) {
    const openParens = (cleaned.match(/\(/g) || []).length;
    const closeParens = (cleaned.match(/\)/g) || []).length;
    if (closeParens > openParens) {
      cleaned = cleaned.replace(/\)+$/, "");
    }
    cleaned = cleaned.replace(/ /g, "%20");
  }
  return cleaned;
}

function buildInternalProxyUrl(
  prompt: string,
  options?: { seed?: string; width?: number; height?: number; engine?: string; fresh?: boolean }
): string {
  const cleanPrompt = sanitizeVisualPrompt(prompt).slice(0, 780);
  const params = new URLSearchParams();
  params.set("prompt", cleanPrompt);
  params.set("seed", options?.seed || hashPromptSeed(cleanPrompt));
  if (options?.width) params.set("width", String(options.width));
  if (options?.height) params.set("height", String(options.height));
  if (options?.engine) params.set("engine", options.engine);
  if (options?.fresh) params.set("fresh", "1");
  return `/api/image?${params.toString()}`;
}

export function normalizeMediaUrlForClient(rawSrc: string, fallbackPrompt = "detailed visual scene"): string {
  return extractPromptAndParams(rawSrc, fallbackPrompt).initialSrc;
}

function extractPromptAndParams(
  rawSrc: string,
  alt: string
): {
  initialSrc: string;
  promptForFallback: string;
  width: number;
  height: number;
} {
  const cleanedUrl = cleanRawImageUrl(rawSrc);
  const altPrompt = sanitizeVisualPrompt(alt);

  if (!cleanedUrl) {
    return {
      initialSrc: buildInternalProxyUrl(altPrompt),
      promptForFallback: altPrompt,
      width: 1024,
      height: 1024,
    };
  }

  if (cleanedUrl.startsWith("data:") || cleanedUrl.startsWith("blob:")) {
    return {
      initialSrc: cleanedUrl,
      promptForFallback: altPrompt,
      width: 1024,
      height: 1024,
    };
  }

  // Server-wrapped `/api/image?prompt=...` route: preserve the exact English `prompt` param for retries!
  if (cleanedUrl.startsWith("/api/image")) {
    try {
      const parsed = new URL(cleanedUrl, "https://axioma.local");
      const queryPrompt = parsed.searchParams.get("prompt");
      const rawWidth = Number(parsed.searchParams.get("width"));
      const rawHeight = Number(parsed.searchParams.get("height"));
      return {
        initialSrc: cleanedUrl,
        promptForFallback: queryPrompt ? sanitizeVisualPrompt(queryPrompt) : altPrompt,
        width:
          Number.isFinite(rawWidth) && rawWidth >= 256 && rawWidth <= 1024
            ? Math.round(rawWidth)
            : 1024,
        height:
          Number.isFinite(rawHeight) && rawHeight >= 256 && rawHeight <= 1024
            ? Math.round(rawHeight)
            : 1024,
      };
    } catch {
      return {
        initialSrc: cleanedUrl,
        promptForFallback: altPrompt,
        width: 1024,
        height: 1024,
      };
    }
  }

  // Intercept any legacy `pollinations.ai` URLs from older chats so the browser NEVER hits Pollinations directly
  try {
    const parsed = new URL(cleanedUrl);
    const isPollinations = parsed.hostname.toLowerCase().includes("pollinations.ai");
    if (isPollinations) {
      const pathMatch = parsed.pathname.match(/\/(?:prompt|p|image)\/(.+)/i);
      let decodedPrompt = altPrompt;
      if (pathMatch?.[1]) {
        try {
          decodedPrompt = sanitizeVisualPrompt(decodeURIComponent(pathMatch[1]));
        } catch {
          decodedPrompt = sanitizeVisualPrompt(pathMatch[1]);
        }
      }

      const rawWidth = Number(parsed.searchParams.get("width"));
      const rawHeight = Number(parsed.searchParams.get("height"));
      const width =
        Number.isFinite(rawWidth) && rawWidth >= 256 && rawWidth <= 1024
          ? Math.round(rawWidth)
          : 1024;
      const height =
        Number.isFinite(rawHeight) && rawHeight >= 256 && rawHeight <= 1024
          ? Math.round(rawHeight)
          : 1024;
      const seed = parsed.searchParams.get("seed") || hashPromptSeed(decodedPrompt);

      return {
        initialSrc: buildInternalProxyUrl(decodedPrompt, { seed, width, height }),
        promptForFallback: decodedPrompt,
        width,
        height,
      };
    }
  } catch {
    if (cleanedUrl.toLowerCase().includes("pollinations.ai")) {
      return {
        initialSrc: buildInternalProxyUrl(altPrompt),
        promptForFallback: altPrompt,
        width: 1024,
        height: 1024,
      };
    }
  }

  return {
    initialSrc: cleanedUrl,
    promptForFallback: altPrompt,
    width: 1024,
    height: 1024,
  };
}

function AiImageCardInner({ src, alt, title, onOpenLightbox }: AiImageCardProps) {
  const displayTitle = useMemo(() => formatCleanMediaTitle(title || alt), [title, alt]);
  const descriptor = useMemo(() => extractPromptAndParams(src, alt), [src, alt]);
  const [currentSrc, setCurrentSrc] = useState<string>(descriptor.initialSrc);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [retryAttempt, setRetryAttempt] = useState<number>(0);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const triggerFallback = useCallback(() => {
    if (retryAttempt === 0) {
      setRetryAttempt(1);
      setIsLoaded(false);
      setHasError(false);
      setCurrentSrc(
        buildInternalProxyUrl(descriptor.promptForFallback, {
          seed: String(Date.now()),
          width: Math.min(descriptor.width, 800),
          height: Math.min(descriptor.height, 800),
          engine: "fallback",
        })
      );
    } else {
      setIsLoaded(false);
      setHasError(true);
    }
  }, [retryAttempt, descriptor]);

  useEffect(() => {
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0 && !isLoaded && !hasError) {
      const raf = requestAnimationFrame(() => {
        setIsLoaded(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [currentSrc, isLoaded, hasError]);

  useEffect(() => {
    if (isLoaded || hasError) return;

    const timeoutMs = retryAttempt === 0 ? 15_000 : 20_000;
    const timer = setTimeout(() => {
      triggerFallback();
    }, timeoutMs);

    return () => clearTimeout(timer);
  }, [currentSrc, isLoaded, hasError, retryAttempt, triggerFallback]);

  const handleManualRetry = () => {
    setHasError(false);
    setIsLoaded(false);
    setRetryAttempt(0);
    setCurrentSrc(
      buildInternalProxyUrl(descriptor.promptForFallback, {
        seed: String(Date.now()),
        width: descriptor.width,
        height: descriptor.height,
        engine: "fallback",
        fresh: true,
      })
    );
  };

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDownloading) return;
    setIsDownloading(true);

    const cleanName =
      displayTitle
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 36) || "axioma-visual";

    try {
      if (currentSrc.startsWith("data:")) {
        const link = document.createElement("a");
        link.href = currentSrc;
        link.download = `${cleanName}-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);
      } else {
        const fetchOpts: RequestInit = currentSrc.startsWith("/")
          ? {}
          : { mode: "cors" };
        const response = await fetch(currentSrc, fetchOpts);
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = `${cleanName}-${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
      }
    } catch {
      const link = document.createElement("a");
      link.href = currentSrc;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.download = `${cleanName}.jpg`;
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      className={`my-3 w-full max-w-[340px] sm:max-w-[440px] group/ai-img relative rounded-2xl overflow-hidden border border-border-subtle bg-bg-surface shadow-md transition-all hover:border-border-strong hover:shadow-lg ${
        !hasError ? "aspect-square" : ""
      }`}
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 z-10 bg-bg-elevated/80 animate-pulse flex flex-col items-center justify-center gap-2.5 text-text-muted select-none">
          <Loader2 className="w-6 h-6 animate-spin text-icon-muted" />
          <span className="text-xs font-medium tracking-tight">Menyiapkan visual...</span>
        </div>
      )}

      {!hasError && (
        <img
          ref={imgRef}
          src={currentSrc}
          alt={displayTitle}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth > 0) {
              setIsLoaded(true);
            } else {
              triggerFallback();
            }
          }}
          onError={() => triggerFallback()}
          onClick={() => isLoaded && onOpenLightbox?.(currentSrc, displayTitle)}
          className={`w-full h-full object-cover rounded-2xl transition-opacity duration-500 ${
            isLoaded
              ? "opacity-100 cursor-pointer transition-transform group-hover/ai-img:scale-[1.01]"
              : "opacity-0 pointer-events-none"
          }`}
        />
      )}

      {isLoaded && !hasError && (
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 text-zinc-200 text-[11px] font-medium border border-white/10 pointer-events-none shadow-sm">
          <Palette className="w-3.5 h-3.5 text-zinc-300" />
          <span>Studio Visual</span>
        </div>
      )}

      {isLoaded && !hasError && (
        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-center justify-between opacity-95 sm:opacity-0 sm:group-hover/ai-img:opacity-100 transition-opacity">
          <span
            title={displayTitle}
            className="text-xs text-white/95 truncate max-w-[58%] font-medium px-1 drop-shadow-sm select-none"
          >
            {displayTitle}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenLightbox?.(currentSrc, displayTitle)}
              title="Perbesar gambar"
              aria-label="Perbesar gambar"
              className="min-w-[40px] min-h-[40px] sm:min-w-0 sm:min-h-0 p-2 sm:p-1.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 text-white transition-colors cursor-pointer flex items-center justify-center"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              title="Unduh gambar"
              aria-label="Unduh gambar"
              className="flex items-center gap-1.5 min-h-[40px] sm:min-h-0 px-3 py-1.5 rounded-lg bg-white text-zinc-900 font-medium text-xs hover:bg-white/90 active:scale-95 transition-all shadow-md cursor-pointer disabled:opacity-50"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-900" />
              ) : (
                <Download className="w-3.5 h-3.5 text-zinc-900" />
              )}
              <span>Unduh Gambar</span>
            </button>
          </div>
        </div>
      )}

      {hasError && (
        <div className="p-4 rounded-2xl bg-bg-elevated border border-border-subtle flex flex-col gap-3 text-text-muted">
          <div className="flex items-center gap-3">
            <CircleAlert className="w-5 h-5 text-amber-500 shrink-0" />
            <div className="text-xs leading-relaxed">
              Visual gagal dimuat karena batas antrean server gambar sementara penuh.{" "}
              <a
                href={currentSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-primary underline font-medium hover:text-text-primary"
              >
                Buka tautan gambar
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={handleManualRetry}
            className="self-start flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-bg-surface hover:bg-bg-subtle text-text-primary text-xs font-medium border border-border-strong cursor-pointer transition-colors active:scale-95"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Muat Ulang Visual</span>
          </button>
        </div>
      )}
    </div>
  );
}

export function AiImageCard(props: AiImageCardProps) {
  return <AiImageCardInner key={`${props.src}::${props.title || props.alt}`} {...props} />;
}

export default AiImageCard;
