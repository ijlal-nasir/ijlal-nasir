"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { islamabadTime, onTheme, readTheme, setTheme } from "./theme";

const tabs = ["products", "work", "contact"];

export function TopBar() {
  const theme = useSyncExternalStore(onTheme, readTheme, () => "night" as const);
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => setTime(islamabadTime());
    const first = requestAnimationFrame(tick);
    const timer = setInterval(tick, 15000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(timer);
    };
  }, []);

  const other = theme === "day" ? "night" : "day";
  return (
    <div className="sticky top-0 z-20 border-b border-line bg-ground/85 font-mono text-[13px] backdrop-blur-md md:text-sm">
      <div className="mx-auto flex h-14 max-w-[84rem] items-stretch px-4 md:px-8">
        <a href="#top" className="mr-3 flex items-center font-semibold md:mr-8">
          ijlal<span className="text-key">.dev</span>
        </a>
        <nav className="flex items-stretch" aria-label="Sections">
          {tabs.map((tab) => (
            <a key={tab} href={`#${tab}`} className="flex items-center px-2 text-soft transition-colors hover:text-ink sm:px-4">
              {tab}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-4">
          <span className="hidden text-soft lg:inline">{time && `${time} in Islamabad`}</span>
          <button
            type="button"
            onClick={() => setTheme(other)}
            aria-label={`Switch to ${other}`}
            className="grid size-10 cursor-pointer place-items-center rounded-md border border-line text-warm transition-colors hover:border-warm"
          >
            <svg viewBox="0 0 20 20" className="size-5" fill="currentColor" aria-hidden>
              {theme === "day" ? (
                <path d="M16.500 12.600A7 7 0 0 1 7.400 3.500a7 7 0 1 0 9.100 9.100z" />
              ) : (
                <path d="M10 6a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM9.200 1h1.600v3H9.200zM9.200 16h1.600v3H9.200zM1 9.200h3v1.600H1zM16 9.200h3v1.600h-3zM3.100 4.200l1.100-1.100 2.100 2.100-1.100 1.100zM13.700 14.800l1.100-1.100 2.100 2.100-1.100 1.100zM15.800 3.100l1.100 1.100-2.100 2.100-1.100-1.100zM5.200 13.700l1.100 1.100-2.100 2.100-1.100-1.100z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
