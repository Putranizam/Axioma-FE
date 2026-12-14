import React from "react";
import Script from "next/script";

/**
 * Editorial Layout (/panduan & /panduan/[slug])
 *
 * Google AdSense script is intentionally isolated to rich publisher-content
 * routes (/panduan and its long-form articles) so Auto Ads never loads on
 * empty chat inputs, private chat sessions, auth callbacks, or 404 screens.
 */
export default function PanduanLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Script
        id="axiova-adsense-editorial"
        async
        strategy="afterInteractive"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5124129835032941"
        crossOrigin="anonymous"
      />
      {children}
    </>
  );
}
