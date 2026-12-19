import React from "react";

interface AxiovaLogoMarkProps {
  className?: string;
  size?: number;
  priority?: boolean;
}

/**
 * Komponen logo terpusat (Single Source of Truth) Axiova:
 * - Merender `/axiova-logo-new.png` (transparan, proporsi terjaga `object-contain`)
 *   secara in-place tanpa mengubah dimensi maupun tata letak komponen pemanggil.
 */
export function AxiovaLogoMark({
  className = "w-full h-full",
  size,
  priority = false,
}: AxiovaLogoMarkProps) {
  return (
    <img
      src="/axiova-logo-new.png"
      alt="Axiova"
      width={size}
      height={size}
      decoding={priority ? "sync" : "async"}
      loading={priority ? "eager" : undefined}
      className={`axiova-logo-mark object-contain shrink-0 select-none ${className}`}
    />
  );
}

export default AxiovaLogoMark;
