import { NextResponse } from "next/server";
import { runQuantitativeScanner } from "@/lib/quantitative/scanners";
import { ScannerType } from "@/types";
import { getLiveMarketPrices } from "@/lib/market/nepseMarket";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = (searchParams.get("type") || "CONSOLIDATING_UP_BREAKOUT") as ScannerType;

  let prices: any[] = [];
  try {
    const live = await getLiveMarketPrices();
    if (live && live.length) prices = live;
  } catch {
    // fall back
  }

  const results = runQuantitativeScanner(type, prices);

  return NextResponse.json({
    scannerType: type,
    count: results.length,
    results,
    timestamp: new Date().toISOString(),
  });
}