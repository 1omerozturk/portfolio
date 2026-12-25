"use client";
import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

const measurementId = "G-E17H5FDP93";
export default function SiteAnalytics() {
  const pathname = usePathname().replace(/^\/en(?=\/|$)/, "");
  const excluded = pathname.startsWith("/admin") || ["/yurtpusula", "/son-vagon"].some(path => pathname === path || pathname.startsWith(`${path}/`));
  useEffect(() => {
    // Disable an already loaded tag when entering a privacy/support route.
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = excluded;
  }, [excluded]);
  if (excluded) return null;
  return <><Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" /><Script id="google-analytics" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || []; function gtag(){window.dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${measurementId}');`}</Script></>;
}
