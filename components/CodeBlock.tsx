"use client";

import React, { memo, useMemo } from "react";
import hljs from "highlight.js/lib/common";
import "./codeblock-hljs.css";
import { Check, Copy, Play } from "lucide-react";

export function isRunnableHtml(language: string, codeString: string): boolean {
  const cleanLang = (language || "").trim().toLowerCase();
  if (cleanLang !== "html" && cleanLang !== "htm") {
    return false;
  }
  const normalized = (codeString || "").toLowerCase();
  if (!normalized) {
    return false;
  }
  return (
    normalized.includes("<!doctype html") ||
    normalized.includes("<html") ||
    (normalized.includes("<body") && normalized.includes("<script"))
  );
}

interface CodeBlockProps {
  language: string;
  rawCode: string;
  isStreaming?: boolean;
  onCopy?: () => void;
  copyKey?: string;
  onCopyCode?: (code: string, copyKey: string) => void;
  isCopied: boolean;
  onRunPreview?: (code: string) => void;
}

export const CodeBlock = memo(function CodeBlock({
  language,
  rawCode,
  isStreaming = false,
  onCopy,
  copyKey,
  onCopyCode,
  isCopied,
  onRunPreview,
}: CodeBlockProps) {
  const displayLanguage = language || "code";
  const canRunPreview = useMemo(
    () => Boolean(onRunPreview) && isRunnableHtml(language, rawCode),
    [onRunPreview, language, rawCode]
  );

  // During active streaming of this message, avoid syntax highlight parsing
  // on every single chunk to ensure 60fps smooth rendering without stutter.
  // Syntax highlighting is applied once the block/streaming completes.
  const highlightedHtml = useMemo(() => {
    if (isStreaming) {
      return null;
    }

    try {
      const cleanLang = (language || "").trim().toLowerCase();
      if (
        !cleanLang ||
        cleanLang === "code" ||
        cleanLang === "text" ||
        cleanLang === "plaintext" ||
        cleanLang === "plain" ||
        cleanLang === "txt"
      ) {
        return null;
      }
      if (hljs.getLanguage(cleanLang)) {
        return hljs.highlight(rawCode, {
          language: cleanLang,
          ignoreIllegals: true,
        }).value;
      }
      return null;
    } catch {
      return null;
    }
  }, [rawCode, language, isStreaming]);

  return (
    <div className="my-3.5 w-full max-w-full min-w-0 rounded-xl bg-[#f4f4f2] border border-zinc-200/80 text-zinc-900 dark:bg-[#161618] dark:border-white/[0.08] dark:text-zinc-100 overflow-hidden shadow-[0_1px_4px_rgba(0,0,0,0.03)] dark:shadow-[0_2px_12px_rgba(0,0,0,0.28)] transition-colors duration-200 hover:border-zinc-300/90 dark:hover:border-white/[0.14]">
      {/* Slim Code Header Bar */}
      <div className="px-3.5 py-1.5 bg-[#ebebea]/80 border-b border-zinc-200/80 dark:bg-[#1c1c1f] dark:border-white/[0.08] flex items-center justify-between gap-2 select-none">
        <span className="text-[11px] font-mono uppercase tracking-[0.06em] text-zinc-500 dark:text-zinc-400">
          {displayLanguage}
        </span>
        <div className="flex items-center gap-1.5">
          {canRunPreview && (
            <button
              type="button"
              disabled={isStreaming}
              onClick={() => onRunPreview?.(rawCode)}
              aria-label="Jalankan pratinjau langsung HTML"
              className="inline-flex items-center gap-1.5 bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 px-2.5 py-1 rounded-md text-xs font-medium transition-[color,background-color,transform] duration-150 active:scale-[0.96] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed min-h-[28px] sm:min-h-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/50 dark:focus-visible:ring-zinc-600/60"
            >
              <Play className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
              <span>Jalankan</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (onCopyCode && copyKey) {
                onCopyCode(rawCode, copyKey);
              } else {
                onCopy?.();
              }
            }}
            aria-label={isCopied ? "Kode berhasil disalin" : "Salin kode"}
            className="inline-flex items-center gap-1.5 font-sans font-medium tracking-tight text-[11.5px] text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/80 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-white/[0.06] transition-[color,background-color,transform] duration-200 active:scale-[0.96] cursor-pointer py-1 px-2 min-h-[32px] sm:min-h-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/50 dark:focus-visible:ring-zinc-600/60"
          >
            {isCopied ? (
              <Check className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-100 shrink-0" strokeWidth={1.5} />
            ) : (
              <Copy className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 shrink-0" strokeWidth={1.5} />
            )}
            <span className={isCopied ? "text-zinc-900 dark:text-zinc-100" : ""}>
              {isCopied ? "Disalin" : "Salin"}
            </span>
          </button>
        </div>
      </div>

      {/* Code Body */}
      <pre
        translate="no"
        className="notranslate p-4 overflow-x-auto text-zinc-900 dark:text-zinc-100 font-mono text-[13px] leading-[1.6] m-0"
      >
        {highlightedHtml ? (
          <code
            key="hljs-code"
            className="hljs font-mono text-[13px] leading-[1.6] block"
            dangerouslySetInnerHTML={{ __html: highlightedHtml }}
          />
        ) : (
          <code
            key="plain-code"
            className="font-mono text-[13px] leading-[1.6] block whitespace-pre"
          >
            <span>{rawCode}</span>
          </code>
        )}
      </pre>
    </div>
  );
});

