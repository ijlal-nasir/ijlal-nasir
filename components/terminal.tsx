"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { setTheme } from "./theme";

const links: Record<string, string> = {
  postpane: "https://www.postpane.com",
  liftpane: "https://www.liftpane.com",
  fluffaboo: "https://stablesystem.co/fluffaboo",
  linkedin: "https://www.linkedin.com/in/ijlalnasir/",
  github: "https://github.com/ijlal-nasir",
};

const Out = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="text-key underline underline-offset-4">
    {children}
  </a>
);

const products = (
  <span className="grid grid-cols-[auto_1fr] gap-x-5">
    <Out href={links.postpane}>postpane</Out> <span>AI social posts, live</span>
    <Out href={links.liftpane}>liftpane</Out> <span>SEO, waitlist open</span>
    <Out href={links.fluffaboo}>fluffaboo</Out> <span>kids&apos; game, coming soon</span>
  </span>
);

type Entry = { id: number; command: string; reply: ReactNode };

/** What each command answers. Returning null clears the screen. */
function run(input: string): ReactNode {
  const [name = "", ...rest] = input.trim().toLowerCase().split(/\s+/);
  const word = rest.join(" ");
  if (name === "help")
    return (
      <span className="grid grid-cols-[auto_1fr] gap-x-5">
        <b>whoami</b> <span>who I am</span>
        <b>products</b> <span>what I build</span>
        <b>open</b> <span>open a product, like: open postpane</span>
        <b>work</b> <span>where I&apos;ve worked</span>
        <b>stack</b> <span>what I build with</span>
        <b>contact</b> <span>how to reach me</span>
        <b>day, night</b> <span>change the light</span>
        <b>clear</b> <span>empty this screen</span>
      </span>
    );
  if (name === "whoami") return "Ijlal Nasir. Senior full-stack engineer, tech lead and founder, in Islamabad.";
  if (name === "products" || name === "ls") return products;
  if (name === "open") {
    if (!links[word]) return "Open what? Try: open postpane, open liftpane or open fluffaboo.";
    window.open(links[word], "_blank", "noopener");
    return (
      <>
        Opening <Out href={links[word]}>{word}</Out> in a new tab.
      </>
    );
  }
  if (name === "work") return <>Tech lead since 2022, developer before that. <Out href="#work">See the full history</Out></>;
  if (name === "stack") return "TypeScript, React, Next.js, React Native, Node.js, Python, Postgres.";
  if (name === "contact" || name === "email") return <Out href="mailto:contact@ijlal.dev">contact@ijlal.dev</Out>;
  if (name === "day" || name === "night") {
    setTheme(name);
    return name === "day" ? "Good morning." : "Lights off.";
  }
  if (name === "sudo") return "Nice try.";
  return `I don't know "${input.trim()}". Type help to see what works.`;
}

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([
    { id: 0, command: "whoami", reply: "Ijlal Nasir. Senior full-stack engineer, tech lead and founder, in Islamabad." },
    { id: 1, command: "products", reply: products },
  ]);
  const [text, setText] = useState("");
  const [back, setBack] = useState(0);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const next = useRef(2);

  useEffect(() => {
    if (next.current > 2) screen.current?.scrollTo({ top: screen.current.scrollHeight });
  }, [entries]);

  const submit = (command: string) => {
    if (!command.trim()) return;
    setText("");
    setBack(0);
    if (command.trim().toLowerCase() === "clear") return setEntries([]);
    const reply = run(command);
    setEntries((all) => [...all, { id: next.current++, command, reply }].slice(-30));
  };

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-panel/90 font-mono text-[13px] leading-[1.75] shadow-[0_30px_80px_-40px_rgb(0_0_0/0.6)] backdrop-blur-md md:text-sm">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-soft">
        <span>ijlal.dev</span>
        <span className="hidden sm:inline">type help</span>
      </div>
      <div ref={screen} role="log" aria-label="Command output" tabIndex={0} className="h-[15.5rem] overflow-y-auto px-4 py-3 md:h-[17rem]" onClick={() => !window.getSelection()?.toString() && window.matchMedia("(pointer: fine)").matches && input.current?.focus({ preventScroll: true })}>
        {entries.map((entry) => (
          <div key={entry.id} className="mb-3">
            <p>
              <span className="text-warm">$ </span>
              {entry.command}
            </p>
            <div className="text-soft [&_b]:font-normal [&_b]:text-ink">{entry.reply}</div>
          </div>
        ))}
        <form
          className="flex items-center"
          onSubmit={(event) => {
            event.preventDefault();
            submit(text);
          }}
        >
          <label htmlFor="command" className="pr-[1ch] text-warm">
            $<span className="sr-only"> Type a command</span>
          </label>
          <span className="relative flex-1">
            {!text && <span aria-hidden className="caret pointer-events-none absolute left-0 top-1/2 -translate-y-1/2" />}
            <input
              ref={input}
              id="command"
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
                event.preventDefault();
                const to = Math.max(0, Math.min(entries.length, back + (event.key === "ArrowUp" ? 1 : -1)));
                setBack(to);
                setText(to ? entries[entries.length - to].command : "");
              }}
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              className="w-full bg-transparent text-base text-ink caret-key outline-none md:text-sm"
            />
          </span>
        </form>
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
        {["help", "work", "stack", "contact"].map((command) => (
          <button key={command} type="button" onClick={() => submit(command)} className="min-h-9 cursor-pointer rounded-md border border-line px-3 text-ink transition-colors hover:border-key hover:text-key">
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
