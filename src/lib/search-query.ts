/** Light plural stemming applied to query terms only (the index is untouched). */
export function stemQueryTerm(term: string): string {
  // boxes → box, churches → church, classes → class
  if (term.length >= 4 && /(ches|shes|sses|xes|zes)$/.test(term)) {
    return term.slice(0, -2);
  }
  // buses → bus, campuses → campus (the stem itself ends in s).
  // Leaves structures → structure and houses → house alone.
  if (term.length >= 5 && term.endsWith("es") && term.slice(0, -2).endsWith("s")) {
    return term.slice(0, -2);
  }
  if (
    term.length >= 4 &&
    term.endsWith("s") &&
    !term.endsWith("ss") &&
    !term.endsWith("us") &&
    !term.endsWith("is")
  ) {
    return term.slice(0, -1);
  }
  return term;
}

/**
 * Phrases used to highlight matches on a destination page after a search.
 * A multi-word query stays one phrase so "mahboob ur rahman" highlights the
 * full name, not each word wherever it appears alone.
 */
export function highlightTerms(query: string): string[] {
  const words = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map(stemQueryTerm);

  if (words.length === 0) return [];
  if (words.length > 1) return [words.join(" ")];
  return words[0].length >= 2 ? [words[0]] : [];
}

/**
 * Appends the search query as a `q` param so the destination page can highlight
 * the matched keywords. Hashes stay at the end (`/history?q=x#section`), and
 * external URLs are left alone.
 */
export function withHighlightQuery(href: string, query: string): string {
  const trimmed = query.trim();
  if (!trimmed) return href;
  if (/^(https?:)?\/\//i.test(href)) return href;

  const hashIndex = href.indexOf("#");
  const pathAndQuery = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : href.slice(hashIndex);
  const separator = pathAndQuery.includes("?") ? "&" : "?";
  return `${pathAndQuery}${separator}q=${encodeURIComponent(trimmed)}${hash}`;
}
