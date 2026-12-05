import React from "react";

interface AxiovaLogoMarkProps {
  className?: string;
  size?: number;
  priority?: boolean;
}

/**
 * Komponen logo terpusat (Single Source of Truth) Axiova:
 * - Merender `/logo.svg` (100% transparan, vektor tajam di semua ukuran layar) secara in-place
 *   tanpa mengubah dimensi maupun tata letak komponen pemanggil.
 */
export function AxiovaLogoMark({ className = "w-full h-full" }: AxiovaLogoMarkProps) {
  return (
    <span
      role="img"
      aria-label="Axiova"
      className={`axiova-logo-mark shrink-0 ${className}`}
    />
  );
}

export default AxiovaLogoMark;
