"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const Chatbot = dynamic(() => import("./chatbot").then((mod) => mod.Chatbot), {
  ssr: false,
  loading: () => null,
});

/**
 * Defers loading the chatbot bundle until the browser is idle, so it never
 * competes with the page's first render.
 */
export function ChatbotLoader() {
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, options?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === "function") {
      const id = idleWindow.requestIdleCallback(() => setReady(true), { timeout: 2500 });
      return () => idleWindow.cancelIdleCallback?.(id);
    }

    const id = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  return ready ? <Chatbot /> : null;
}
