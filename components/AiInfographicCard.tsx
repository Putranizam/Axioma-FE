"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Download, FileCode2, Maximize2, Loader2, CircleAlert } from "lucide-react";
import { formatCleanMediaTitle, normalizeMediaUrlForClient } from "./AiImageCard";

export interface AiInfographicCardProps {
  svg?: string;
  src?: string;
  title?: string;
  aspectRatio?: string;
  onOpenLightbox?: (url: string, name: string) => void;
}

/**
 * Defensive second-layer client SVG sanitizer (paired with server `sanitizeSvg`).
 * Strips dangerous tags, event handlers, and scriptable URIs before creating a Blob URL.
 */
export function sanitizeSvgForClient(rawSvg: string): string {
  const source = String(rawSvg || "").trim();
  const match = source.match(/<svg\b[\s\S]*?<\/svg>/i);
  if (!match) return "";

  let svg = match[0];
  const dangerousTags = [
    "script",
    "foreignObject",
    "iframe",
    "object",
    "embed",
    "link",
    "meta",
    "base",
    "image",
  ];
  for (const tag of dangerousTags) {
    svg = svg
      .replace(new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, "gi"), "")
      .replace(new RegExp(`<${tag}\\b[^>]*\\/?>`, "gi"), "");
  }

  svg = svg
    .replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (full, css: string) =>
      /@import|url\s*\(|expression\s*\(/i.test(css || "") ? "" : full
    )
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\s+on[a-z0-9_-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(
      /\s+(?:xlink:)?(?:href|src|action|formaction|data)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
      (full, dq, sq, uq) => {
        const val = String(dq ?? sq ?? uq ?? "")
          .trim()
          .toLowerCase()
          .replace(/[\u0000-\u0020]+/g, "");
        if (
          val.startsWith("javascript:") ||
          val.startsWith("vbscript:") ||
          val.startsWith("data:text/html") ||
          val.startsWith("http://") ||
          val.startsWith("https://")
        ) {
          return "";
        }
        return full;
      }
    );

  if (!/<svg\b[^>]*\bxmlns\s*=/i.test(svg)) {
    svg = svg.replace(/^<svg\b/i, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return svg.trim();
}

function decodeSvgDataUrl(dataUrl: string): string {
  try {
    const trimmed = dataUrl.trim();
    if (/^data:image\/svg\+xml;base64,/i.test(trimmed)) {
      const b64 = trimmed.slice(trimmed.indexOf(",") + 1);
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      return new TextDecoder("utf-8").decode(bytes);
    }
    if (/^data:image\/svg\+xml[,;]/i.test(trimmed)) {
      return decodeURIComponent(trimmed.slice(trimmed.indexOf(",") + 1));
    }
  } catch {
    // Ignore malformed data URLs
  }
  return "";
}

function extractSvgDimensions(
  svgText: string,
  fallbackAspectRatio?: string
): { width: number; height: number } {
  const vbMatch = svgText.match(/\bviewBox\s*=\s*["']\s*([-\d.]+)\s+([-\d.]+)\s+([\d.]+)\s+([\d.]+)\s*["']/i);
  if (vbMatch) {
    const w = Number.parseFloat(vbMatch[3] || "");
    const h = Number.parseFloat(vbMatch[4] || "");
    if (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) {
      return { width: Math.round(w), height: Math.round(h) };
    }
  }
  const wMatch = svgText.match(/<svg\b[^>]*\bwidth\s*=\s*["']([\d.]+)(?:px)?["']/i);
  const hMatch = svgText.match(/<svg\b[^>]*\bheight\s*=\s*["']([\d.]+)(?:px)?["']/i);
  if (wMatch && hMatch) {
    const w = Number.parseFloat(wMatch[1] || "");
    const h = Number.parseFloat(hMatch[1] || "");
    if (Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0) {
      return { width: Math.round(w), height: Math.round(h) };
    }
  }
  return fallbackAspectRatio === "16:9"
    ? { width: 1400, height: 900 }
    : { width: 1080, height: 1350 };
}

function slugifyTitle(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 42) || "axioma-infografis"
  );
}

export function AiInfographicCard({
  svg,
  src,
  title,
  aspectRatio,
  onOpenLightbox,
}: AiInfographicCardProps) {
  const displayTitle = useMemo(
    () => formatCleanMediaTitle((title || "").replace(/^infographic:\s*/i, ""), "Infografis"),
    [title]
  );
  const normalizedSrc = useMemo(() => (src ? normalizeMediaUrlForClient(src) : ""), [src]);

  // Resolve clean inline SVG text when provided via SSE or data:image/svg+xml URL
  const inlineCleanSvg = useMemo(() => {
    if (svg && svg.trim()) {
      return sanitizeSvgForClient(svg);
    }
    if (normalizedSrc && /^data:image\/svg\+xml/i.test(normalizedSrc)) {
      const decoded = decodeSvgDataUrl(normalizedSrc);
      return decoded ? sanitizeSvgForClient(decoded) : "";
    }
    return "";
  }, [svg, normalizedSrc]);

  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isExportingPng, setIsExportingPng] = useState<boolean>(false);
  const [isExportingSvg, setIsExportingSvg] = useState<boolean>(false);

  // Safely render inline SVG through an isolated Blob URL in <img> (blocks script execution automatically)
  useEffect(() => {
    if (!inlineCleanSvg) {
      setBlobUrl(null);
      return;
    }
    const blob = new Blob([inlineCleanSvg], { type: "image/svg+xml;charset=utf-8" });
    const nextUrl = URL.createObjectURL(blob);
    setBlobUrl(nextUrl);
    setHasError(false);
    return () => {
      URL.revokeObjectURL(nextUrl);
    };
  }, [inlineCleanSvg]);

  const displayUrl = blobUrl || normalizedSrc;
  const isWide = aspectRatio === "16:9" || aspectRatio === "4:3";
  const cardWidthClass = isWide ? "max-w-2xl" : "max-w-[380px] sm:max-w-[480px]";
  const skeletonAspectClass = isWide ? "aspect-[14/9]" : "aspect-[4/5]";

  const resolveSvgSourceText = async (): Promise<string> => {
    if (inlineCleanSvg) return inlineCleanSvg;
    if (!normalizedSrc) return "";
    const fetchOpts: RequestInit = normalizedSrc.startsWith("/") ? {} : { mode: "cors" };
    const res = await fetch(normalizedSrc, fetchOpts);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const text = await res.text();
    return sanitizeSvgForClient(text);
  };

  const handleDownloadSvg = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isExportingSvg || !displayUrl) return;
    setIsExportingSvg(true);
    const slug = slugifyTitle(displayTitle);
    try {
      const cleanSvg = await resolveSvgSourceText();
      if (!cleanSvg) throw new Error("Empty SVG");
      const fileBlob = new Blob([cleanSvg], { type: "image/svg+xml;charset=utf-8" });
      const dlUrl = URL.createObjectURL(fileBlob);
      const link = document.createElement("a");
      link.href = dlUrl;
      link.download = `${slug}-${Date.now()}.svg`;
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(dlUrl), 2500);
    } catch {
      if (normalizedSrc) {
        const link = document.createElement("a");
        link.href = normalizedSrc;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.download = `${slug}.svg`;
        document.body.appendChild(link);
        link.click();
        link.parentNode?.removeChild(link);
      }
    } finally {
      setIsExportingSvg(false);
    }
  };

  const handleDownloadPngHd = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isExportingPng || !displayUrl) return;
    setIsExportingPng(true);
    const slug = slugifyTitle(displayTitle);
    let tempSvgBlobUrl: string | null = null;
    try {
      const cleanSvg = await resolveSvgSourceText();
      if (!cleanSvg) throw new Error("Empty SVG");
      const { width, height } = extractSvgDimensions(cleanSvg, aspectRatio);
      const scale = 2;

      const svgBlob = new Blob([cleanSvg], { type: "image/svg+xml;charset=utf-8" });
      tempSvgBlobUrl = URL.createObjectURL(svgBlob);

      const loadedImg = await new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error("Failed rasterizing SVG"));
        img.src = tempSvgBlobUrl!;
      });

      const canvas = document.createElement("canvas");
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D unavailable");

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.scale(scale, scale);
      ctx.drawImage(loadedImg, 0, 0, width, height);

      const pngBlob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((b) => resolve(b), "image/png", 1)
      );
      if (!pngBlob) throw new Error("PNG export failed");

      const pngUrl = URL.createObjectURL(pngBlob);
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = `${slug}-hd-2x-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(pngUrl), 3000);
    } catch {
      // Fallback to SVG download if browser blocks canvas export
      await handleDownloadSvg(e);
    } finally {
      if (tempSvgBlobUrl) {
        URL.revokeObjectURL(tempSvgBlobUrl);
      }
      setIsExportingPng(false);
    }
  };

  return (
    <div
      className={`my-3 ${cardWidthClass} w-full group/ai-infographic relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/10 bg-white dark:bg-zinc-950 shadow-sm dark:shadow-lg transition-all hover:border-zinc-300 dark:hover:border-white/20`}
    >
      {/* Shimmer Loading Skeleton */}
      {!isLoaded && !hasError && (
        <div
          className={`w-full ${skeletonAspectClass} bg-zinc-100 dark:bg-zinc-900/90 animate-pulse flex flex-col items-center justify-center gap-2.5 text-zinc-500 dark:text-zinc-400 select-none`}
        >
          <Loader2 className="w-6 h-6 animate-spin text-zinc-500 dark:text-zinc-400" strokeWidth={1.5} />
          <span className="text-xs font-medium tracking-tight">Memuat infografis vektor...</span>
        </div>
      )}

      {/* Safe Vector SVG rendered via isolated Blob/HTTPS URL inside <img> (XSS-safe) */}
      {!hasError && displayUrl && (
        <img
          src={displayUrl}
          alt={displayTitle}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setIsLoaded(false);
            setHasError(true);
          }}
          onClick={() => isLoaded && onOpenLightbox?.(displayUrl, displayTitle)}
          className={`w-full h-auto block rounded-xl bg-zinc-50 dark:bg-zinc-900 transition-opacity duration-300 ${
            isLoaded
              ? "opacity-100 cursor-pointer"
              : "opacity-0 h-0 overflow-hidden pointer-events-none"
          }`}
        />
      )}

      {/* Clean Bottom Action Bar: Perbesar, Unduh PNG (HD 2x), Unduh SVG */}
      {isLoaded && !hasError && (
        <div className="p-3 bg-zinc-50 dark:bg-zinc-900/90 border-t border-zinc-200 dark:border-white/10 flex items-center justify-between gap-2 flex-wrap">
          <span className="text-xs text-zinc-900 dark:text-zinc-100 truncate max-w-[44%] font-medium">
            {displayTitle}
          </span>
          <div className="flex items-center gap-1.5 shrink-0 ml-auto flex-wrap">
            {onOpenLightbox && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenLightbox(displayUrl, displayTitle);
                }}
                title="Perbesar infografis"
                aria-label="Perbesar infografis"
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-200/80 hover:bg-zinc-300/80 text-zinc-800 dark:bg-white/[0.08] dark:hover:bg-white/[0.15] dark:text-zinc-100 text-xs font-medium transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
                <span>Perbesar</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadSvg}
              disabled={isExportingSvg}
              title="Unduh SVG vektor"
              aria-label="Unduh SVG"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-200/80 hover:bg-zinc-300/80 text-zinc-800 dark:bg-white/[0.08] dark:hover:bg-white/[0.15] dark:text-zinc-100 text-xs font-medium transition-colors cursor-pointer disabled:opacity-50"
            >
              {isExportingSvg ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" strokeWidth={1.5} />
              ) : (
                <FileCode2 className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
              )}
              <span>Unduh SVG</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPngHd}
              disabled={isExportingPng}
              title="Unduh PNG resolusi tinggi 2x"
              aria-label="Unduh PNG HD 2x"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 font-medium text-xs active:scale-95 transition-all shadow-xs cursor-pointer disabled:opacity-50"
            >
              {isExportingPng ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" strokeWidth={1.5} />
              ) : (
                <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
              )}
              <span>Unduh PNG (HD 2x)</span>
            </button>
          </div>
        </div>
      )}

      {/* Error Fallback */}
      {hasError && (
        <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/90 border border-zinc-200 dark:border-white/10 flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
          <CircleAlert className="w-5 h-5 text-zinc-600 dark:text-zinc-400 shrink-0" strokeWidth={1.5} />
          <div className="text-xs leading-relaxed">
            <span>Gagal memuat pratinjau infografis. </span>
            {displayUrl && (
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="text-zinc-900 dark:text-zinc-100 underline font-medium cursor-pointer"
              >
                Unduh berkas SVG
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AiInfographicCard;
