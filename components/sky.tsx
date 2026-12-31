"use client";

import { useEffect, useRef, useState } from "react";

type RGB = [number, number, number];
type Look = { at: number; top: string; low: string; far: string; mid: string; near: string };

/** How the sky and hills look through the day. Everything in between is blended. */
const looks: Look[] = [
  { at: 0, top: "#1d2b66", low: "#4457a6", far: "#34458f", mid: "#263577", near: "#18245a" },
  { at: 4.75, top: "#1d2b66", low: "#4457a6", far: "#34458f", mid: "#263577", near: "#18245a" },
  { at: 6, top: "#b9cdf6", low: "#ffd9bf", far: "#a9b4dc", mid: "#7a93ba", near: "#456f82" },
  { at: 8.5, top: "#a9d8ff", low: "#eaf6ff", far: "#a5c8dc", mid: "#6ba196", near: "#2c6a58" },
  { at: 16, top: "#a9d8ff", low: "#eaf6ff", far: "#a5c8dc", mid: "#6ba196", near: "#2c6a58" },
  { at: 18, top: "#f7c3c8", low: "#ffd3a1", far: "#cf9fb4", mid: "#92759f", near: "#4c4f80" },
  { at: 19.5, top: "#1d2b66", low: "#5a5cab", far: "#3b4693", mid: "#283578", near: "#18245a" },
  { at: 24, top: "#1d2b66", low: "#4457a6", far: "#34458f", mid: "#263577", near: "#18245a" },
];

const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as RGB;
const css = (c: RGB) => `rgb(${c.map(Math.round).join(" ")})`;
const mix = (a: RGB, b: RGB, t: number) => a.map((v, i) => v + (b[i] - v) * t) as RGB;
const light = (c: RGB) => {
  const [r, g, b] = c.map((v) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

function lookAt(hour: number) {
  const i = Math.max(0, looks.findLastIndex((l) => l.at <= hour));
  const a = looks[i];
  const b = looks[Math.min(i + 1, looks.length - 1)];
  const t = b.at === a.at ? 0 : (hour - a.at) / (b.at - a.at);
  const at = (k: "top" | "low" | "far" | "mid" | "near") => mix(rgb(a[k]), rgb(b[k]), t);
  return { top: at("top"), low: at("low"), far: at("far"), mid: at("mid"), near: at("near") };
}

/** The hour in Islamabad, as a number: 14.5 is half past two. */
function islamabadHour() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return get("hour") + get("minute") / 60;
}

const clock = (hour: number) => {
  const minutes = Math.round(hour * 60) % 1440;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
};

const stars = Array.from({ length: 46 }, (_, i) => ({ x: (i * 61.8) % 100, y: ((i * 37.3) % 58) + 2, r: i % 7 === 0 ? 1.6 : 1 }));
const windows = Array.from({ length: 34 }, (_, i) => ({ x: 40 + ((i * 97.3) % 1360), y: 206 + ((i * 41.7) % 16) }));

export function Sky() {
  const [hour, setHour] = useState(9);
  const [live, setLive] = useState(true);
  const touched = useRef(false);

  // The sun travels from morning to the time it really is in Islamabad.
  useEffect(() => {
    const now = islamabadHour();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const jump = requestAnimationFrame(() => setHour(now));
      return () => cancelAnimationFrame(jump);
    }
    let frame = 0;
    const start = performance.now() + 500;
    const step = (time: number) => {
      if (touched.current) return;
      const t = Math.min(1, Math.max(0, (time - start) / 1800));
      setHour(9 + (now - 9) * (1 - (1 - t) ** 3));
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  const c = lookAt(hour);
  const behindText = light(mix(c.top, c.low, 0.35));
  const dark = 1.05 / (behindText + 0.05) > (behindText + 0.05) / 0.064;
  const ink = dark ? "#ffffff" : "#14203d";
  const working = hour >= 9 && hour < 18;
  const night = Math.max(0, Math.min(1, hour < 12 ? (6 - hour) / 1.2 : (hour - 18.2) / 1.2));
  // Up at 5:30, down at 18:30. The moon takes the other half.
  const sun = (hour - 5.5) / 13;
  const moon = ((hour + 5.5) % 24) / 11;
  // Both keep to the right, clear of the headline. The moon stays high on wide screens and low on small ones, so white text never crosses it.
  const height = (t: number) => Math.sin(Math.PI * Math.max(0, Math.min(1, t)));

  return (
    <header className="relative isolate overflow-hidden" style={{ background: `linear-gradient(${css(c.top)}, ${css(c.low)} 78%)`, color: ink }}>
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ opacity: night }}>
          {stars.map((s, i) => (
            <span key={i} className="absolute rounded-full bg-white" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.r * 2, height: s.r * 2, opacity: 0.75 }} />
          ))}
        </div>
        {sun > -0.05 && sun < 1.05 && (
          <span className="absolute size-20 -translate-x-1/2 rounded-full bg-[#ffc83d] md:size-28" style={{ left: `${82 + sun * 8}%`, top: `${72 - height(sun) * 59}%` }} />
        )}
        {moon > -0.05 && moon < 1.05 && (
          <span className="absolute top-[53%] size-14 -translate-x-1/2 rounded-full bg-[#f4f1dd] md:size-20 lg:top-(--moon)" style={{ left: `${82 + moon * 8}%`, "--moon": `${24 - height(moon) * 11}%`, opacity: night } as React.CSSProperties} />
        )}
        <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-72 w-full md:h-[max(26rem,23vw)]">
          <path fill={css(c.far)} d="M0 150C80 128 130 84 206 92S330 146 402 118 520 30 604 40 736 128 812 112 936 52 1016 64 1130 138 1212 116 1370 70 1440 84V320H0Z" />
          <path fill={css(c.mid)} d="M0 172C96 138 176 120 262 142S420 198 520 166 690 88 786 106 926 180 1024 168 1190 102 1276 118 1400 166 1440 156V320H0Z" />
          <path fill={css(c.near)} d="M0 206C120 182 236 166 372 180S620 210 760 200 1010 158 1144 170 1350 206 1440 194V320H0Z" />
          <g fill="#ffd97a" className="max-md:hidden" style={{ opacity: night }}>
            {windows.map((w, i) => (
              <rect key={i} x={w.x} y={w.y} width="3.500" height="4" rx="1" />
            ))}
          </g>
        </svg>
      </div>

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 text-[17px] font-semibold md:px-8">
        <a href="#top" className="text-xl tracking-tight">
          Ijlal Nasir
        </a>
        <div className="flex gap-5 md:gap-8">
          <a href="#products" className="underline-offset-4 hover:underline">
            Products
          </a>
          <a href="#work" className="underline-offset-4 hover:underline">
            Work
          </a>
          <a href="#contact" className="underline-offset-4 hover:underline">
            Contact
          </a>
        </div>
      </nav>

      <div id="top" className="mx-auto max-w-6xl px-5 pb-[18.5rem] pt-12 md:px-8 md:pb-[max(25.5rem,22.5vw)] md:pt-20">
        <h1 className="text-[clamp(2.1rem,11vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.045em]">
          <span className="block">Tech lead by day.</span>
          <span className="block">Founder by night.</span>
        </h1>
        <p className="mt-7 max-w-[36rem] text-lg font-medium leading-relaxed md:text-[1.4rem] md:leading-[1.55]">
          I&apos;m Ijlal. I&apos;ve spent nine years building web and mobile products for other people. Now I build my own as well.
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 text-white">
        <div className="mx-auto max-w-6xl px-5 pb-5 md:px-8 md:pb-7">
          <p className="text-[15px] font-medium leading-snug md:text-lg">
            <span className="font-bold">{clock(hour)}</span>
            {live ? " in Islamabad right now. " : " in Islamabad. "}
            {working ? "Leading products at a venture studio." : "Building my own things, or asleep."}
          </p>
          <input
            type="range"
            min={0}
            max={24}
            step={0.25}
            value={hour}
            aria-label="Time of day in Islamabad"
            aria-valuetext={clock(hour)}
            onChange={(event) => {
              touched.current = true;
              setLive(false);
              setHour(Number(event.target.value));
            }}
            className="day mt-1"
            style={{ "--handle": night > 0.5 ? "#8fa0e6" : "#ffc83d" } as React.CSSProperties}
          />
        </div>
      </div>
    </header>
  );
}
