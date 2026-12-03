import React from "react";

interface AxiovaLogoMarkProps {
  className?: string;
  size?: number;
  priority?: boolean;
}

/**
 * Logo resmi Axiova 3D Ribbon "A" dengan deteksi tema real-time berbasis CSS:
 * - Hanya mengunduh 1 aset sesuai tema aktif (`html.dark` vs terang), tanpa double preload `<link rel="preload">`.
 * - Berpindah tema seketika tanpa flicker saat pengguna mengubah mode Terang/Gelap/Sistem.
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
