import { NextRequest, NextResponse } from "next/server";
import { searchSiteContent } from "@/lib/site-search";

export function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  if (query.length > 200) {
    return NextResponse.json(
      { error: "Search query must be 200 characters or fewer." },
      { status: 400 }
    );
  }

  const rawLimit = request.nextUrl.searchParams.get("limit");
  const limit = rawLimit
    ? Math.min(Math.max(Number.parseInt(rawLimit, 10) || 0, 1), 200)
    : undefined;

  const results = searchSiteContent(query, { limit }).map(
    ({ title, href, category, description, role }) => ({
      title,
      href,
      category,
      description,
      role,
    })
  );
  const response = NextResponse.json({ results });
  // Same query → same results; let browsers/CDNs reuse the response briefly.
  response.headers.set(
    "Cache-Control",
    "public, max-age=30, s-maxage=60, stale-while-revalidate=300"
  );
  return response;
}
