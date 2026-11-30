"use client";

import { useLayoutEffect, useRef, useState } from "react";

export function Photo({
  src,
  alt,
  initials,
  className,
  compact = false,
}: {
  src: string;
  alt: string;
  initials: string;
  className?: string;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (failed) {
    return (
      <div
        className={`grid place-items-center overflow-hidden bg-[linear-gradient(165deg,#f7f7f7,#e7e7e7)] ${className ?? ""}`}
        role="img"
        aria-label={alt}
      >
        <span className={`font-display tracking-[0.08em] text-ink ${compact ? "text-sm" : "text-4xl"}`}>
          {initials}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
