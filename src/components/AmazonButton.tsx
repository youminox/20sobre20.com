"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps extends AmazonLinkSpec {
  label?: string;
  compact?: boolean;
  className?: string;
  directUrl?: string | null;
  regionOverride?: AmazonStoreRegion;
}

export default function AmazonButton({
  queryES,
  queryUS,
  asinES,
  asinUS,
  label,
  compact = false,
  className = "",
  directUrl,
  regionOverride,
}: AmazonButtonProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("v20-region-change", onChange);
    return () => window.removeEventListener("v20-region-change", onChange);
  }, []);

  const region = regionOverride || detectedRegion;
  const href =
    region === "ES" && directUrl
      ? directUrl
      : buildAmazonUrl({ queryES, queryUS, asinES, asinUS }, region);
  const storeName = region === "ES" ? "Amazon España" : "Amazon USA/Latam";

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#6b1a2c] font-bold text-[#efe3cf] shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#822137] ${
        compact ? "px-4 py-2 text-xs" : "px-5 py-3 text-xs sm:text-sm"
      } ${className}`}
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#b9803a] text-[10px] font-black text-[#120d0b]">
        →
      </span>
      <span>{label || `Ver en ${storeName}`}</span>
    </a>
  );
}
