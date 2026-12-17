
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  try {
    const apiKey = process.env.NEWS_API_KEY?.trim();

    if (!apiKey) {
      return NextResponse.json(
        { error: "NEWS_API_KEY is missing" },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);

    const category =
      searchParams.get("category") || "general";

    const query =
      (searchParams.get("q") || "").trim().slice(0, 100);

    const page = Number(searchParams.get("page") || "1");

    const pageSize = 10;

    const categories = [
      "general",
      "politics",
      "business",
      "technology",
      "sports",
      "entertainment",
      "world",
    ];

    if (
      !categories.includes(category) ||
      !Number.isInteger(page) ||
      page < 1 ||
      page > 10
    ) {
      return NextResponse.json(
        { error: "Invalid category or page" },
        { status: 400 }
      );
    }

    let url: URL;

    if (category === "politics" || category === "world") {
      url = new URL(
        "https://newsapi.org/v2/everything"
      );

      const categoryQuery =
        category === "politics"
          ? "(politics OR election OR government)"
          : "(international OR diplomacy OR geopolitics)";

      const safeQuery = query.replace(/["\\]/g, "");

      url.searchParams.set(
        "q",
        safeQuery
          ? `${categoryQuery} AND "${safeQuery}"`
          : categoryQuery
      );

      url.searchParams.set("language", "en");
      url.searchParams.set("sortBy", "publishedAt");

    } else {
      url = new URL(
        "https://newsapi.org/v2/top-headlines"
      );

      url.searchParams.set("country", "us");
      url.searchParams.set("category", category);

      if (query) {
        url.searchParams.set("q", query);
      }
    }

    url.searchParams.set("page", String(page));
    url.searchParams.set("pageSize", String(pageSize));

    const response = await fetch(url.toString(), {
      headers: {
        "X-Api-Key": apiKey,
      },
      next: {
        revalidate: 900,
      },
    });

    const data = await response.json();

    if (!response.ok || data.status !== "ok") {
      return NextResponse.json(
        {
          error: data.message || "Unable to fetch news",
        },
        {
          status: response.status >= 400
            ? response.status
            : 502,
        }
      );
    }

    return NextResponse.json({
      status: data.status,
      articles: data.articles || [],
      totalResults: Math.min(data.totalResults || 0, 100),
      page,
      pageSize,
    });

  } catch {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
