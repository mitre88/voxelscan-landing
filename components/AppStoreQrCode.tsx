"use client";

import { useMemo } from "react";
import QRCode from "qrcode";
import { APP_INFO } from "@/lib/appInfo";

interface AppStoreQrCodeProps {
  size?: number;
  ariaLabel: string;
  className?: string;
}

export function AppStoreQrCode({
  size = 180,
  ariaLabel,
  className = "",
}: AppStoreQrCodeProps) {
  const { moduleCount, pathD } = useMemo(() => {
    const qr = QRCode.create(APP_INFO.appStoreUrl, {
      errorCorrectionLevel: "M",
    });
    const count = qr.modules.size;
    const data = qr.modules.data;
    let d = "";
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (data[row * count + col]) {
          d += `M${col},${row}h1v1h-1z`;
        }
      }
    }
    return { moduleCount: count, pathD: d };
  }, []);

  const quiet = 3;
  const viewBoxSize = moduleCount + quiet * 2;

  return (
    <div
      className={`inline-flex items-center justify-center rounded-2xl bg-white p-2.5 ring-1 ring-black/10 ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        role="img"
        aria-label={ariaLabel}
        viewBox={`-${quiet} -${quiet} ${viewBoxSize} ${viewBoxSize}`}
        className="w-full h-full block"
        shapeRendering="crispEdges"
      >
        <rect
          x={-quiet}
          y={-quiet}
          width={viewBoxSize}
          height={viewBoxSize}
          fill="#FFFFFF"
        />
        <path d={pathD} fill="#111318" />
      </svg>
    </div>
  );
}
