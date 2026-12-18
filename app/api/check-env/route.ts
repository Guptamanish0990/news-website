import { NextResponse } from "next/server";

export async function GET() {
  const newsApiKey = process.env.NEWS_API_KEY?.trim();
  const mongoUri = process.env.MONGODB_URI?.trim();

  return NextResponse.json(
    {
      newsApiKeyAvailable: Boolean(newsApiKey),
      mongoUriAvailable: Boolean(mongoUri),
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}