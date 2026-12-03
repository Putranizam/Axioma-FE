"use client";

import React, { useMemo, useRef, useState } from "react";
import { Download, Maximize2, Loader2, CircleAlert } from "lucide-react";

interface AiVideoCardProps {
  src: string;
  title?: string;
  aspectRatio?: string;
}

const RAW_ENV_BACKEND_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || "").trim();
const BACKEND_BASE_URL = RAW_ENV_BACKEND_URL
  ? RAW_ENV_BACKEND_URL.replace(/\/+$/, "").replace(/\/api$/, "")
  : process.env.NODE_ENV === "development"
  ? "http://localhost:8000"
  : "https://axioma-be.onrender.com";

export function resolveVideoClientUrl(rawSrc: string): string {
  const trimmed = (rawSrc || "").trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("/api/media/video/") || trimmed.startsWith("/api/generate/video/")) {
    return `${BACKEND_BASE_URL}${trimmed}`;
  }
  return trimmed;
}

export function AiVideoCard({ src, title, aspectRatio }: AiVideoCardProps) {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const resolvedSrc = useMemo(() => resolveVideoClientUrl(src), [src]);
  const videoAspectClass = useMemo(() => {
    const r = (aspectRatio || "").trim();
    if (r === "9:16") return "aspect-[9/16]";
    if (r === "1:1") return "aspect-square";
    return "aspect-video";
  }, [aspectRatio]);
  const cardWidthClass =
    (aspectRatio || "").trim() === "9:16" ? "max-w-[280px]" : "max-w-xl";

  const cleanTitle = (title || "video-axiova")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 36) || "video-axiova";

  const handleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!vid) return;
    if (typeof vid.requestFullscreen === "function") {
      vid.requestFullscreen().catch(() => {});
    } else if (typeof vid.webkitEnterFullscreen === "function") {
      try {
        vid.webkitEnterFullscreen();
      } catch {}
    }
  };

  const handleDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDownloading || !resolvedSrc) return;
    setIsDownloading(true);

    try {
      if (resolvedSrc.startsWith("data:")) {
        const link = document.createElement("a");
        link.href = resolvedSrc;
        link.download = `${cleanTitle}-${Date.now()}.mp4`;
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);
      } else {
        const response = await fetch(resolvedSrc, { mode: "cors" });
        if (!response.ok) throw new Error("Fetch failed");
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = `${cleanTitle}-${Date.now()}.mp4`;
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
      }
    } catch {
      const link = document.createElement("a");
      link.href = resolvedSrc;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.download = `${cleanTitle}.mp4`;
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      className={`my-3 ${cardWidthClass} w-full group/ai-video relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950 shadow-sm dark:shadow-lg transition-all hover:border-zinc-300 dark:hover:border-white/20`}
    >
      {/* Shimmer Loading Skeleton (no overlay badge) */}
      {!isLoaded && !hasError && (
        <div
          className={`w-full ${videoAspectClass} bg-zinc-100 dark:bg-zinc-900/90 animate-pulse flex flex-col items-center justify-center gap-2.5 text-zinc-500 dark:text-zinc-400 select-none`}
        >
          <Loader2 className="w-6 h-6 animate-spin text-zinc-500 dark:text-zinc-400" strokeWidth={1.5} />
          <span className="text-xs font-medium tracking-tight">Memuat video...</span>
        </div>
      )}

      {/* Clean Watermark-Free & Badge-Free HTML5 Video Player with Smooth Fade-In */}
      {!hasError && resolvedSrc && (
        <video
          ref={videoRef}
          src={resolvedSrc}
          controls
          playsInline
          preload="metadata"
          onLoadedMetadata={() => setIsLoaded(true)}
          onLoadedData={() => setIsLoaded(true)}
          onCanPlay={() => setIsLoaded(true)}
          onError={() => {
            setIsLoaded(false);
            setHasError(true);
          }}
          className={`w-full rounded-t-2xl bg-zinc-950 ${videoAspectClass} object-cover transition-opacity duration-300 ${
            isLoaded ? "opacity-100 block" : "opacity-0 h-0 overflow-hidden pointer-events-none"
          }`}
        />
      )}

      {/* Clean Bottom Action Bar (Fullscreen & Download MP4) */}
      {isLoaded && !hasError && (
        <div className="p-3 bg-zinc-50 dark:bg-zinc-900/90 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs text-zinc-900 dark:text-zinc-100 truncate max-w-[48%] font-medium">
            {title || "Video"}
          </span>
          <div className="flex items-center gap-2 shrink-0 ml-auto">
            <button
              type="button"
              onClick={handleFullscreen}
              title="Layar Penuh"
              aria-label="Layar Penuh"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-200/80 hover:bg-zinc-300/80 text-zinc-800 dark:bg-white/[0.08] dark:hover:bg-white/[0.15] dark:text-zinc-100 text-xs font-medium transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
              <span>Layar Penuh</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={isDownloading}
              title="Unduh Video (.mp4)"
              aria-label="Unduh Video (.mp4)"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 font-medium text-xs active:scale-95 transition-all shadow-xs cursor-pointer disabled:opacity-50"
            >
              {isDownloading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" strokeWidth={1.5} />
              ) : (
                <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
              )}
              <span>Unduh Video (.mp4)</span>
            </button>
          </div>
        </div>
      )}

      {/* Error Fallback */}
      {hasError && (
        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/10 flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
          <CircleAlert className="w-5 h-5 text-zinc-600 dark:text-zinc-400 shrink-0" strokeWidth={1.5} />
          <div className="text-xs leading-relaxed">
            <span>Format video tidak dapat diputar langsung di peramban. </span>
            <a
              href={resolvedSrc}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-900 dark:text-zinc-100 underline font-medium hover:text-zinc-900 dark:hover:text-white"
            >
              Unduh atau putar video di tab baru
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default AiVideoCard;
