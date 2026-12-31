"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  return (
    <button
      type="button"
      onClick={() =>
        navigator.clipboard.writeText(email).then(
          () => setState("done"),
          () => setState("failed"),
        )
      }
      className="min-h-12 cursor-pointer rounded-lg border border-line px-6 font-mono text-sm transition-colors hover:border-key hover:text-key"
    >
      <span aria-live="polite">{state === "done" ? "Copied" : state === "failed" ? "Select and copy it above" : "Copy address"}</span>
    </button>
  );
}
