import { NextResponse } from "next/server";
import {
  generateStockAIRecommendation,
  getAllAIRecommendations,
} from "@/lib/ai/recommendationEngine";
import { getLiveMarketPrices } from "@/lib/market/nepseMarket";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get("symbol");

  let prices: any[] = [];
  try {
    const live = await getLiveMarketPrices();
    if (live && live.length) prices = live;
  } catch {
    // fall back
  }

  if (symbol) {
    const stock = prices.find((s) => s.symbol === symbol.toUpperCase());
    const rec = generateStockAIRecommendation(symbol.toUpperCase(), stock);
    return NextResponse.json(rec);
  }

  const recommendations = getAllAIRecommendations(prices);
  return NextResponse.json({
    count: recommendations.length,
    recommendations,
    generatedAt: new Date().toISOString(),
    modelVersion: "NEPSE-Quant-Ensemble-v3.4.1",
  });
}