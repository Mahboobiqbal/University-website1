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

  const results = searchSiteContent(query, { limit: 8 }).map(
    ({ title, href, category, description }) => ({
      title,
      href,
      category,
      description,
    })
  );
  return NextResponse.json({ results });
}
