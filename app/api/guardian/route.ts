import { NextRequest, NextResponse } from "next/server";

const sections: Record<string, string> = {
  politics: "politics",
  business: "business",
  technology: "technology",
  sports: "sport",
  entertainment: "culture",
  world: "world",
};

interface GuardianItem {
  id: string;
  webTitle: string;
  webUrl: string;
  webPublicationDate: string;
  sectionName: string;
  fields?: {
    thumbnail?: string;
    byline?: string;
  };
}

export async function GET(request: NextRequest) {
  try {
    const apiKey = process.env.GUARDIAN_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GUARDIAN_API_KEY is missing" },
        { status: 500 }
      );
    }

    const searchParams = request.nextUrl.searchParams;

    const category =
      searchParams.get("category") || "general";

    const query =
      searchParams.get("q")?.trim() || "";

    const rawPage = Number(
      searchParams.get("page") || "1"
    );

    const page =
      Number.isSafeInteger(rawPage) && rawPage > 0
        ? rawPage
        : 1;

    const pageSize = 10;

    const url = new URL(
      "https://content.guardianapis.com/search"
    );

    url.searchParams.set("api-key", apiKey);
    url.searchParams.set("page", String(page));
    url.searchParams.set("page-size", String(pageSize));
    url.searchParams.set("order-by", "newest");
    url.searchParams.set("type", "article");
    url.searchParams.set(
      "show-fields",
      "thumbnail,byline"
    );

    if (sections[category]) {
      url.searchParams.set(
        "section",
        sections[category]
      );
    }

    if (query) {
      url.searchParams.set("q", query);
    }

    const response = await fetch(url.toString(), {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Guardian API request failed" },
        { status: response.status === 429 ? 429 : 502 }
      );
    }

    const data = await response.json();

    if (data.response?.status !== "ok") {
      return NextResponse.json(
        { error: "Guardian API returned an error" },
        { status: 502 }
      );
    }

    const articles = (
      data.response.results as GuardianItem[]
    ).map((article) => ({
      id: article.id,
      title: article.webTitle,
      author: article.fields?.byline || null,
      url: article.webUrl,
      urlToImage: article.fields?.thumbnail || null,
      publishedAt: article.webPublicationDate,
      category: article.sectionName,
      source: {
        name: "The Guardian",
      },
    }));

    return NextResponse.json({
      status: "ok",
      totalResults: data.response.total,
      totalPages: data.response.pages,
      articles,
    });

  } catch {
    return NextResponse.json(
      { error: "Unable to fetch Guardian news" },
      { status: 500 }
    );
  }
}