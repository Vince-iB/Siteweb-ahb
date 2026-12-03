"use client";

import { useEffect } from "react";

const SCRIPT_SRC = "https://widgets.scorenco.com/host/widgets.js";

export function ScorencoWidget({ widgetId }: { widgetId: string }) {
  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    // Score'n'co's embed has a fixed light background it doesn't expose a
    // theme API for, so it's framed in its own white panel instead of
    // fighting the iframe's styles from the parent page.
    <div className="rounded-xl bg-white p-2 shadow-[0_20px_40px_rgba(0,0,0,0.25)]">
      <div data-widget-id={widgetId} />
    </div>
  );
}
