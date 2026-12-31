"use client";

import { useEffect, useRef } from "react";

import { onTheme } from "./theme";

const ROWS = 44;
const COLS = 120;
/** Lines that run away from the viewer, one per step across the ground. */
const RAILS = 80;

/** Height of the ground at a point: long ridges with smaller folds, flat along the middle valley. */
function ground(x: number, z: number) {
  const ridge = Math.sin(x * 0.55 + Math.sin(z * 0.21) * 1.3) * Math.cos(z * 0.33 + x * 0.12);
  const fold = Math.sin(x * 1.7 + z * 0.8) * 0.28 + Math.cos(x * 2.9 - z * 1.3) * 0.12;
  const valley = Math.min(1, 0.22 + (x * x) / 26);
  // A soft floor, so slopes ease into the valley without a hard edge.
  return Math.log1p(Math.exp((ridge + fold + 0.35) * 4)) * 0.25 * valley;
}

/** The hills behind Islamabad as a moving wireframe. It rises a little under the pointer. */
export function Terrain({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let seen = true;
    let colors = { mesh: "", back: "" };
    const pointer = { x: 0, on: 0, target: 0 };

    const paint = (time: number) => {
      const travel = still ? 3 : time * 0.00028;
      const shift = travel % 1;
      const base = Math.floor(travel);
      pointer.on += (pointer.target - pointer.on) * 0.06;
      ctx.clearRect(0, 0, width, height);
      const spread = Math.max(width * 0.115, 92);
      const lift = height * 0.42;

      const row = (r: number) => {
        const depth = r - shift + 1;
        const scale = 9 / (Math.max(0.2, depth) + 8);
        const z = (r + base) * 0.42;
        const y0 = height * 0.2 + height * 0.86 * scale * scale;
        const at = (sx: number) => {
          const near = pointer.on * Math.exp(-(((sx - pointer.x) / 150) ** 2)) * 0.45 * scale;
          return y0 - (ground((sx - width / 2) / (spread * scale), z) * scale + near) * lift;
        };
        return { depth, scale, at, fade: Math.max(0, Math.min(1, (ROWS - depth + 1) / 14)) };
      };

      // Far rows first. Each one is filled, so nearer hills hide what is behind them.
      let far: ReturnType<typeof row> | null = null;
      for (let r = ROWS; r >= 0; r--) {
        const here = row(r);
        const ink = `rgb(${colors.mesh} / `;
        if (far) {
          ctx.beginPath();
          for (let i = -RAILS; i <= RAILS; i++) {
            const x1 = width / 2 + i * 0.38 * spread * far.scale;
            const x2 = width / 2 + i * 0.38 * spread * here.scale;
            if ((x1 < 0 && x2 < 0) || (x1 > width && x2 > width)) continue;
            ctx.moveTo(x1, far.at(x1));
            ctx.lineTo(x2, here.at(x2));
          }
          ctx.lineWidth = 0.6;
          ctx.strokeStyle = `${ink}${(0.1 + 0.42 * here.scale) * here.fade})`;
          ctx.stroke();
        }
        ctx.beginPath();
        for (let c = 0; c <= COLS; c++) ctx.lineTo((c / COLS) * width, here.at((c / COLS) * width));
        ctx.save();
        ctx.lineTo(width, height * 2);
        ctx.lineTo(0, height * 2);
        ctx.closePath();
        ctx.fillStyle = colors.back;
        ctx.globalAlpha = here.fade;
        ctx.fill();
        ctx.restore();
        ctx.beginPath();
        for (let c = 0; c <= COLS; c++) ctx.lineTo((c / COLS) * width, here.at((c / COLS) * width));
        ctx.lineWidth = 0.6 + here.scale * 0.8;
        ctx.strokeStyle = `${ink}${(0.2 + 0.7 * here.scale) * here.fade})`;
        ctx.stroke();
        far = here;
      }
    };

    const loop = (time: number) => {
      paint(time);
      if (seen && !still) frame = requestAnimationFrame(loop);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };
    const theme = () => {
      const style = getComputedStyle(document.documentElement);
      colors = { mesh: style.getPropertyValue("--mesh").trim(), back: style.getPropertyValue("--ground").trim() };
      restart();
    };
    const size = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    };
    const move = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = event.clientX - box.left;
      pointer.target = event.pointerType === "mouse" && event.clientY > box.top && event.clientY < box.bottom ? 1 : 0;
    };

    theme();
    size();
    const sizes = new ResizeObserver(size);
    sizes.observe(canvas);
    const views = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      if (seen) restart();
    });
    views.observe(canvas);
    const off = onTheme(theme);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      off();
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={className} />;
}
