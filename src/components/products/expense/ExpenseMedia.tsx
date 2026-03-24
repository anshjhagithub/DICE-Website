"use client";

import Image from "next/image";
import { useState } from "react";

const VIDEO_EXT = [".mp4", ".webm", ".mov", ".jpg", ".jpeg", ".png", ".webp"];

function isVideoPath(path: string) {
  const lower = path.toLowerCase();
  return VIDEO_EXT.some((ext) => lower.endsWith(ext));
}

type ExpenseMediaProps = {
  imagePath: string;
  videoPath?: string;
  alt: string;
  placeholderLabel: string;
  className?: string;
  autoPlay?: boolean;
  /** true = object-contain (no cropping). Default true. */
  contain?: boolean;
};

function SVGMockup({ label }: { label: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-dice-primary/12 via-section-slate/8 to-dice-accent/12 backdrop-blur-sm">
      <div className="relative">
        <svg width="260" height="160" viewBox="0 0 260 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-90 drop-shadow-2xl">
          <defs>
            <linearGradient id="screenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6B21A8" stopOpacity="0.05"/>
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.08"/>
            </linearGradient>
          </defs>
          <rect x="10" y="10" width="240" height="140" rx="12" fill="url(#screenGradient)" stroke="#E5E7EB" strokeWidth="1" opacity="0.9"/>
          <rect x="10" y="10" width="240" height="36" rx="12" fill="#F9FAFB" opacity="0.8"/>
          <rect x="10" y="34" width="240" height="12" fill="#F9FAFB" opacity="0.6"/>
          <circle cx="32" cy="28" r="5" fill="#FF6B35" opacity="0.8"/>
          <circle cx="48" cy="28" r="5" fill="#FFB347" opacity="0.8"/>
          <circle cx="64" cy="28" r="5" fill="#57CC99" opacity="0.8"/>
          <rect x="24" y="62" width="80" height="8" rx="4" fill="#6B21A8" opacity="0.2"/>
          <rect x="24" y="78" width="140" height="6" rx="3" fill="#E5E7EB" opacity="0.7"/>
          <rect x="24" y="92" width="120" height="6" rx="3" fill="#E5E7EB" opacity="0.7"/>
          <rect x="24" y="106" width="100" height="6" rx="3" fill="#E5E7EB" opacity="0.7"/>
          <rect x="180" y="60" width="60" height="72" rx="8" fill="#6B21A8" opacity="0.12"/>
          <rect x="188" y="73" width="44" height="6" rx="3" fill="#6B21A8" opacity="0.4"/>
          <rect x="188" y="87" width="36" height="6" rx="3" fill="#6B21A8" opacity="0.3"/>
          <rect x="188" y="101" width="40" height="6" rx="3" fill="#6B21A8" opacity="0.3"/>
          <rect x="24" y="122" width="72" height="20" rx="6" fill="#6B21A8" opacity="0.9"/>
          <rect x="34" y="129" width="52" height="6" rx="3" fill="white" opacity="0.9"/>
        </svg>
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent rounded-xl" />
      </div>
      <p className="text-sm text-dice-muted/90 font-medium max-w-[220px] text-center leading-snug drop-shadow">{label}</p>
    </div>
  );
}

export function ExpenseMedia({
  imagePath,
  videoPath: videoPathProp,
  alt,
  placeholderLabel,
  className = "",
  autoPlay = false,
  contain = true,
}: ExpenseMediaProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoPath = videoPathProp;
  const objectFit = contain ? "object-contain" : "object-cover";

  // Both failed — show SVG mockup
  if (imageFailed && (videoFailed || !videoPath)) {
    return <SVGMockup label={placeholderLabel} />;
  }

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      {/* Try video first */}
      {videoPath && !videoFailed && (
        <video
          src={videoPath}
          poster={!imageFailed ? imagePath : undefined}
          className={`absolute inset-0 w-full h-full ${objectFit} object-center`}
          style={{ 
            objectPosition: "center",
            filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.15)) brightness(1.05) contrast(1.02)",
          }}
          loop
          muted={autoPlay}
          playsInline
          autoPlay={autoPlay}
          preload="metadata"
          onError={() => setVideoFailed(true)}
          aria-label={alt}
        />
      )}

      {/* Fallback to image */}
      {(!videoPath || videoFailed) && !imageFailed && (
        <Image
          src={imagePath}
          alt={alt}
          width={800}
          height={600}
          className={`w-full h-full ${objectFit} object-center`}
          style={{
            objectPosition: "center",
            filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.15)) brightness(1.05) contrast(1.02)",
          }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
          onError={() => setImageFailed(true)}
        />
      )}

      {/* Image also failed */}
      {(!videoPath || videoFailed) && imageFailed && <SVGMockup label={placeholderLabel} />}
    </div>
  );
}

export { isVideoPath };
