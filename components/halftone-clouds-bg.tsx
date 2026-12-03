"use client";

import { useEffect, useRef } from "react";

type CloudDef = {
  yFrac: number;
  xFrac: number;
  w: number;
  h: number;
  blobs: Array<[cx: number, cy: number, rx: number, ry: number]>;
};

const CLOUDS: CloudDef[] = [
  {
    yFrac: 0.14,
    xFrac: 0.32,
    w: 380,
    h: 150,
    blobs: [
      [0.32, 0.62, 0.24, 0.28],
      [0.48, 0.42, 0.22, 0.34],
      [0.64, 0.56, 0.24, 0.28],
      [0.49, 0.66, 0.34, 0.22],
    ],
  },
  {
    yFrac: 0.22,
    xFrac: 0.78,
    w: 440,
    h: 170,
    blobs: [
      [0.28, 0.64, 0.22, 0.26],
      [0.45, 0.44, 0.24, 0.36],
      [0.66, 0.52, 0.24, 0.3],
      [0.52, 0.68, 0.36, 0.22],
    ],
  },
  {
    yFrac: 0.54,
    xFrac: 0.26,
    w: 320,
    h: 130,
    blobs: [
      [0.3, 0.62, 0.24, 0.28],
      [0.46, 0.44, 0.21, 0.32],
      [0.64, 0.6, 0.25, 0.26],
      [0.48, 0.68, 0.34, 0.2],
    ],
  },
  {
    yFrac: 0.66,
    xFrac: 0.58,
    w: 460,
    h: 180,
    blobs: [
      [0.28, 0.64, 0.22, 0.28],
      [0.42, 0.42, 0.2, 0.34],
      [0.6, 0.48, 0.22, 0.32],
      [0.74, 0.64, 0.2, 0.24],
      [0.52, 0.68, 0.38, 0.22],
    ],
  },
  {
    yFrac: 0.88,
    xFrac: 0.84,
    w: 360,
    h: 140,
    blobs: [
      [0.34, 0.6, 0.24, 0.28],
      [0.5, 0.44, 0.22, 0.34],
      [0.68, 0.58, 0.22, 0.26],
      [0.52, 0.66, 0.34, 0.22],
    ],
  },
];

const GRID = 8;

function drawCloud(
  ctx: CanvasRenderingContext2D,
  cloud: CloudDef,
  offsetX: number,
  offsetY: number,
  dotColor: string,
) {
  ctx.fillStyle = dotColor;

  for (let y = GRID / 2; y < cloud.h; y += GRID) {
    for (let x = GRID / 2; x < cloud.w; x += GRID) {
      const nx = x / cloud.w;
      const ny = y / cloud.h;

      let density = 0;
      for (const [cx, cy, rx, ry] of cloud.blobs) {
        const dx = (nx - cx) / rx;
        const dy = (ny - cy) / ry;
        const d2 = dx * dx + dy * dy;
        if (d2 < 1) {
          density = Math.max(density, 1 - d2);
        }
      }

      if (ny > 0.78) {
        density *= Math.max(0, 1 - (ny - 0.78) / 0.16);
      }

      if (density <= 0.08) continue;

      const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
      const jitter = hash - Math.floor(hash);
      if (density < 0.28 && jitter > density * 2.8) continue;

      const r = Math.min(2.9, 0.75 + density * 2.2);
      ctx.beginPath();
      ctx.arc(offsetX + x, offsetY + y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** Static dithered halftone clouds rendered on a fixed background canvas (clipped past the sidebar). */
export function HalftoneCloudsBg() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.ceil(width * dpr);
      canvas.height = Math.ceil(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const mainEl = document.getElementById("main");
      const mainLeft = mainEl ? mainEl.getBoundingClientRect().left : 0;
      const safeLeft = window.innerWidth >= 1024 && mainLeft > 0 ? mainLeft : 0;

      ctx.save();
      if (safeLeft > 0) {
        ctx.beginPath();
        ctx.rect(safeLeft, 0, width - safeLeft, height);
        ctx.clip();
      }

      const isDark = document.documentElement.dataset.theme === "dark";
      const dotColor = isDark ? "rgba(155, 155, 165, 0.36)" : "rgba(90, 92, 102, 0.26)";

      for (const cloud of CLOUDS) {
        const x = cloud.xFrac * width - cloud.w / 2;
        const y = cloud.yFrac * height - cloud.h / 2;
        drawCloud(ctx, cloud, x, y, dotColor);
      }

      if (safeLeft > 0) {
        const fadeW = 28;
        const grad = ctx.createLinearGradient(safeLeft, 0, safeLeft + fadeW, 0);
        grad.addColorStop(0, "rgba(0,0,0,1)");
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = grad;
        ctx.fillRect(safeLeft, 0, fadeW, height);
      }

      ctx.restore();
    };

    const observer = new MutationObserver(render);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    render();
    window.addEventListener("resize", render, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", render);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 select-none will-change-transform"
    />
  );
}
