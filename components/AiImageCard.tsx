"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { Download, Maximize2, Loader2, CircleAlert, RotateCw } from "lucide-react";

interface AiImageCardProps {
  src: string;
  alt: string;
  title?: string;
  aspectRatio?: string;
  onOpenLightbox?: (url: string, name: string) => void;
}

const RAW_COMMAND_OR_PARTICLE_ONLY = new Set([
  "dong", "donk", "ya", "yuk", "nih", "deh", "sih", "lah", "coba", "tolong", "please",
  "gambar", "foto", "image", "photo", "visual", "buatkan", "bikinin", "buatin",
]);

const RAW_ENV_BACKEND_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "").trim();
const BACKEND_BASE_URL = RAW_ENV_BACKEND_URL
  ? RAW_ENV_BACKEND_URL.replace(/\/+$/, "").replace(/\/api$/, "")
  : process.env.NODE_ENV === "development"
  ? "http://localhost:8000"
  : "https://axioma-be.onrender.com";

/**
 * Formats a clean, concise 2–5 word title for the bottom-left card label and Lightbox header,
 * guarding against raw user command sentences or leftover particles ("dong").
 */
export function formatCleanMediaTitle(rawTitle?: string, fallbackLabel = "Gambar"): string {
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

function cleanRawMediaUrl(rawUrl: string): string {
  let cleaned = (rawUrl || "").trim().replace(/^['"`]+|['"`]+$/g, "");
  if (cleaned.startsWith("http") || cleaned.startsWith("/api/")) {
    const openParens = (cleaned.match(/\(/g) || []).length;
    const closeParens = (cleaned.match(/\)/g) || []).length;
    if (closeParens > openParens) {
      cleaned = cleaned.replace(/\)+$/, "");
    }
    cleaned = cleaned.replace(/ /g, "%20");
  }
  if (cleaned.startsWith("/api/media/")) {
    return `${BACKEND_BASE_URL}${cleaned}`;
  }
  return cleaned;
}

export function normalizeMediaUrlForClient(
  rawSrc: string,
  _fallbackPrompt?: string
): string {
  return cleanRawMediaUrl(rawSrc);
}

function AiImageCardInner({ src, alt, title, aspectRatio, onOpenLightbox }: AiImageCardProps) {
  const displayTitle = useMemo(() => formatCleanMediaTitle(title || alt), [title, alt]);
  const resolvedSrc = useMemo(() => cleanRawMediaUrl(src), [src]);
  const skeletonAspectClass = useMemo(() => {
    const r = (aspectRatio || "").trim();
    if (r === "16:9") return "aspect-video";
    if (r === "9:16") return "aspect-[9/16]";
    if (r === "4:3") return "aspect-[4/3]";
    if (r === "3:4") return "aspect-[3/4]";
    return "aspect-square";
  }, [aspectRatio]);
  const [currentSrc, setCurrentSrc] = useState<string>(resolvedSrc);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0 && !isLoaded && !hasError) {
      const raf = requestAnimationFrame(() => {
        setIsLoaded(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [currentSrc, isLoaded, hasError]);

  const handleManualRetry = () => {
    setHasError(false);
    setIsLoaded(false);
    if (resolvedSrc.startsWith("data:") || resolvedSrc.startsWith("blob:")) {
      setCurrentSrc(resolvedSrc);
      return;
    }
    const separator = resolvedSrc.includes("?") ? "&" : "?";
    setCurrentSrc(`${resolvedSrc}${separator}t=${Date.now()}`);
  };

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDownloading || !currentSrc) return;
    setIsDownloading(true);

    const cleanName =
      displayTitle
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 36) || "axiova-image";

    try {
      if (currentSrc.startsWith("data:")) {
        const mimeMatch = currentSrc.match(/^data:image\/([a-z0-9+.-]+);/i);
        const ext =
          mimeMatch?.[1] === "png" ? "png" : mimeMatch?.[1] === "webp" ? "webp" : "jpg";
        const link = document.createElement("a");
        link.href = currentSrc;
        link.download = `${cleanName}-${Date.now()}.${ext}`;
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);
      } else {
        const fetchOpts: RequestInit = currentSrc.startsWith("/") ? {} : { mode: "cors" };
        const response = await fetch(currentSrc, fetchOpts);
        if (!response.ok) throw new Error("Image fetch failed");
        const blob = await response.blob();
        const ext = blob.type.includes("png")
          ? "png"
          : blob.type.includes("webp")
          ? "webp"
          : "jpg";
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = `${cleanName}-${Date.now()}.${ext}`;
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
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
        !hasError ? "min-h-[240px]" : ""
      }`}
    >
      {/* Shimmer Loading Skeleton */}
      {!isLoaded && !hasError && (
        <div
          className={`${skeletonAspectClass} w-full bg-bg-elevated/80 animate-pulse flex flex-col items-center justify-center gap-2.5 text-text-muted select-none`}
        >
          <Loader2 className="w-6 h-6 animate-spin text-icon-muted" />
          <span className="text-xs font-medium tracking-tight">Menyiapkan gambar...</span>
        </div>
      )}

      {/* Clean Watermark-Free & Badge-Free Image */}
      {!hasError && currentSrc && (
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
              setHasError(true);
            }
          }}
          onError={() => {
            setIsLoaded(false);
            setHasError(true);
          }}
          onClick={() => isLoaded && onOpenLightbox?.(currentSrc, displayTitle)}
          className={`w-full h-auto object-cover rounded-2xl transition-opacity duration-500 ${
            isLoaded
              ? "opacity-100 cursor-pointer transition-transform group-hover/ai-img:scale-[1.01]"
              : "opacity-0 absolute inset-0 pointer-events-none"
          }`}
        />
      )}

      {/* Clean Hover / Mobile Action Footer (Fullscreen & Download) */}
      {isLoaded && !hasError && (
        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex items-center justify-between opacity-95 sm:opacity-0 sm:group-hover/ai-img:opacity-100 transition-opacity duration-200">
          <span
            title={displayTitle}
            className="text-xs text-white/95 truncate max-w-[54%] font-medium px-1 drop-shadow-sm select-none"
          >
            {displayTitle}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenLightbox?.(currentSrc, displayTitle);
              }}
              title="Perbesar layar penuh"
              aria-label="Perbesar gambar layar penuh"
              className="min-w-[38px] min-h-[38px] sm:min-w-0 sm:min-h-0 p-2 sm:p-1.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 text-white transition-colors cursor-pointer flex items-center justify-center"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              title="Unduh gambar"
              aria-label="Unduh gambar"
              className="flex items-center gap-1.5 min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-lg bg-white text-zinc-900 font-medium text-xs hover:bg-white/90 active:scale-95 transition-all shadow-md cursor-pointer disabled:opacity-50"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-zinc-900" />
              ) : (
                <Download className="w-3.5 h-3.5 text-zinc-900" />
              )}
              <span>Unduh</span>
            </button>
          </div>
        </div>
      )}

      {hasError && (
        <div className="p-4 rounded-2xl bg-bg-elevated border border-border-subtle flex flex-col gap-3 text-text-muted">
          <div className="flex items-center gap-3">
            <CircleAlert className="w-5 h-5 text-amber-500 shrink-0" />
            <div className="text-xs leading-relaxed">
              <span>Gambar tidak dapat dimuat saat ini.</span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleManualRetry}
            className="self-start flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-bg-surface hover:bg-bg-subtle text-text-primary text-xs font-medium border border-border-strong cursor-pointer transition-colors active:scale-95"
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Muat Ulang</span>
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
