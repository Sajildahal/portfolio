import { NextResponse } from "next/server";
import {
  computeMarketSentiment,
  detectUnusualActivity,
} from "@/lib/sentiment/sentimentEngine";
import { getLiveMarketPrices } from "@/lib/market/nepseMarket";

export async function GET() {
  let prices: any[] = [];
  try {
    const live = await getLiveMarketPrices();
    if (live && live.length) prices = live;
  } catch {
    // fall back to static
  }
  const sentiment = computeMarketSentiment(prices);
  const unusualAlerts = detectUnusualActivity(prices);

  return NextResponse.json({
    sentiment,
    unusualAlerts,
    asOf: new Date().toISOString(),
  });
}