"use client";

import * as React from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { highlightTerms } from "@/lib/search-query";

const MARK_ATTR = "data-uos-highlight";
const SKIP_SELECTOR = "script, style, textarea, mark, [data-no-highlight]";
// Words in a phrase may be separated by spaces, line breaks or dashes
// (e.g. "Mahboob-ur-Rahman" vs the query "mahboob ur rahman").
const PHRASE_SEPARATOR = "[\\s\\-–—]+";

function unwrapHighlights(root: HTMLElement) {
  root.querySelectorAll(`mark[${MARK_ATTR}]`).forEach((mark) => {
    const parent = mark.parentNode;
    if (!parent) return;
    parent.replaceChild(document.createTextNode(mark.textContent ?? ""), mark);
    parent.normalize();
  });
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function phrasePattern(phrase: string): RegExp {
  const pattern = phrase
    .split(/\s+/)
    .filter(Boolean)
    .map(escapeRegExp)
    .join(PHRASE_SEPARATOR);
  return new RegExp(pattern, "gi");
}

function wrapMatches(text: Text, pattern: RegExp) {
  const value = text.nodeValue ?? "";
  const fragment = document.createDocumentFragment();
  let lastIndex = 0;
  pattern.lastIndex = 0;
  let match = pattern.exec(value);

  while (match !== null) {
    const start = match.index;
    const matched = match[0];
    if (matched.length === 0) {
      pattern.lastIndex += 1;
      match = pattern.exec(value);
      continue;
    }
    if (start > lastIndex) {
      fragment.appendChild(document.createTextNode(value.slice(lastIndex, start)));
    }
    const mark = document.createElement("mark");
    mark.setAttribute(MARK_ATTR, "");
    mark.className = "uos-search-highlight";
    mark.textContent = matched;
    fragment.appendChild(mark);
    lastIndex = start + matched.length;
    match = pattern.exec(value);
  }

  if (fragment.childNodes.length === 0) return;
  if (lastIndex < value.length) {
    fragment.appendChild(document.createTextNode(value.slice(lastIndex)));
  }
  text.parentNode?.replaceChild(fragment, text);
}

function highlightPhrase(root: HTMLElement, phrase: string) {
  const pattern = phrasePattern(phrase);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const candidates: Text[] = [];
  let node = walker.nextNode();
  while (node) {
    const text = node as Text;
    const element = text.parentElement;
    if (!element || element.closest(SKIP_SELECTOR)) {
      node = walker.nextNode();
      continue;
    }
    pattern.lastIndex = 0;
    if (pattern.test(text.nodeValue ?? "")) {
      candidates.push(text);
    }
    node = walker.nextNode();
  }
  candidates.forEach((text) => wrapMatches(text, pattern));
}

/**
 * Reads the `q` param carried over from a search and wraps every occurrence of
 * the searched phrase inside <main> with <mark>, like a browser find-in-page.
 * Multi-word queries match only as a whole phrase, never word-by-word.
 */
export function SearchHighlight() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";

  React.useEffect(() => {
    const root = document.querySelector("main");
    if (!root) return;
    unwrapHighlights(root);

    const phrases = highlightTerms(query);
    if (phrases.length === 0) return;

    phrases.forEach((phrase) => highlightPhrase(root, phrase));

    const first = root.querySelector(`mark[${MARK_ATTR}]`);
    if (first && typeof first.scrollIntoView === "function") {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      first.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
    }

    return () => unwrapHighlights(root);
  }, [pathname, query]);

  return null;
}
