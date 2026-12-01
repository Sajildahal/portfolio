// ============================================================================
// NEPSE Verified Market Data & Listed Company Profiles
// ============================================================================

import { Company, MarketIndex, MarketPrice, Sector } from "@/types";

export const NEPSE_SECTORS: Sector[] = [
  "Commercial Banks",
  "Development Banks",
  "Finance",
  "Hotels And Tourism",
  "Hydro Power",
  "Investment",
  "Life Insurance",
  "Manufacturing And Processing",
  "Microfinance",
  "Non Life Insurance",
  "Others",
  "Tradings",
  "Mutual Fund",
];

export const NEPSE_COMPANIES: Company[] = [
  {
    symbol: "NABIL",
    name: "Nabil Bank Limited",
    sector: "Commercial Banks",
    listedShares: 270569970,
    paidUpCapital: 27056997000,
    eps: 26.42,
    bookValue: 214.8,
    pe: 19.8,
    pb: 2.43,
    roe: 12.8,
    roa: 1.4,
    dividendYield: 2.3,
    high52: 635.0,
    low52: 450.0,
  },
  {
    symbol: "GBIME",
    name: "Global IME Bank Limited",
    sector: "Commercial Banks",
    listedShares: 361287000,
    paidUpCapital: 36128700000,
    eps: 16.85,
    bookValue: 168.2,
    pe: 14.2,
    pb: 1.42,
    roe: 10.2,
    roa: 1.1,
    dividendYield: 3.5,
    high52: 285.0,
    low52: 182.0,
  },
  {
    symbol: "NICA",
    name: "NIC Asia Bank Limited",
    sector: "Commercial Banks",
    listedShares: 149175660,
    paidUpCapital: 14917566000,
    eps: 22.1,
    bookValue: 192.4,
    pe: 18.5,
    pb: 2.12,
    roe: 11.5,
    roa: 1.2,
    dividendYield: 1.8,
    high52: 560.0,
    low52: 375.0,
  },
  {
    symbol: "SCB",
    name: "Standard Chartered Bank Nepal Ltd",
    sector: "Commercial Banks",
    listedShares: 94294540,
    paidUpCapital: 9429454000,
    eps: 32.45,
    bookValue: 228.6,
    pe: 17.8,
    pb: 2.52,
    roe: 14.6,
    roa: 2.1,
    dividendYield: 4.2,
    high52: 660.0,
    low52: 480.0,
  },
  {
    symbol: "CHCL",
    name: "Chilime Hydropower Co. Limited",
    sector: "Hydro Power",
    listedShares: 79800000,
    paidUpCapital: 7980000000,
    eps: 12.8,
    bookValue: 165.4,
    pe: 34.5,
    pb: 2.67,
    roe: 8.1,
    roa: 6.2,
    dividendYield: 2.5,
    high52: 540.0,
    low52: 380.0,
  },
  {
    symbol: "SHPC",
    name: "Sanima Mai Hydropower Ltd.",
    sector: "Hydro Power",
    listedShares: 30892510,
    paidUpCapital: 3089251000,
    eps: 18.4,
    bookValue: 154.2,
    pe: 19.8,
    pb: 2.36,
    roe: 12.4,
    roa: 8.5,
    dividendYield: 3.1,
    high52: 420.0,
    low52: 265.0,
  },
  {
    symbol: "UPPER",
    name: "Upper Tamakoshi Hydropower Ltd",
    sector: "Hydro Power",
    listedShares: 211800000,
    paidUpCapital: 21180000000,
    eps: -4.2,
    bookValue: 88.5,
    pe: -52.0,
    pb: 2.48,
    roe: -4.5,
    roa: -1.2,
    dividendYield: 0.0,
    high52: 310.0,
    low52: 175.0,
  },
  {
    symbol: "HDHPC",
    name: "Himal Dolakha Hydropower Co. Ltd.",
    sector: "Hydro Power",
    listedShares: 16000000,
    paidUpCapital: 1600000000,
    eps: 4.2,
    bookValue: 104.2,
    pe: 38.0,
    pb: 1.53,
    roe: 4.1,
    roa: 2.2,
    dividendYield: 0.0,
    high52: 210.0,
    low52: 110.0,
  },
  {
    symbol: "NLIC",
    name: "Nepal Life Insurance Co. Ltd.",
    sector: "Life Insurance",
    listedShares: 82079660,
    paidUpCapital: 8207966000,
    eps: 8.4,
    bookValue: 132.8,
    pe: 78.5,
    pb: 4.96,
    roe: 6.4,
    roa: 0.8,
    dividendYield: 1.2,
    high52: 780.0,
    low52: 560.0,
  },
  {
    symbol: "SICL",
    name: "Shikhar Insurance Co. Ltd.",
    sector: "Non Life Insurance",
    listedShares: 26553800,
    paidUpCapital: 2655380000,
    eps: 21.6,
    bookValue: 204.5,
    pe: 36.8,
    pb: 3.88,
    roe: 10.8,
    roa: 3.5,
    dividendYield: 2.8,
    high52: 950.0,
    low52: 680.0,
  },
  {
    symbol: "CBBL",
    name: "Chhimek Laghubitta Bittiya Sanstha Ltd.",
    sector: "Microfinance",
    listedShares: 29771000,
    paidUpCapital: 2977100000,
    eps: 38.9,
    bookValue: 278.4,
    pe: 23.4,
    pb: 3.26,
    roe: 14.5,
    roa: 2.8,
    dividendYield: 3.8,
    high52: 1120.0,
    low52: 760.0,
  },
  {
    symbol: "SHIVM",
    name: "Shivam Cements Ltd",
    sector: "Manufacturing And Processing",
    listedShares: 44000000,
    paidUpCapital: 4400000000,
    eps: 11.2,
    bookValue: 186.2,
    pe: 46.2,
    pb: 2.78,
    roe: 6.1,
    roa: 4.2,
    dividendYield: 1.5,
    high52: 620.0,
    low52: 410.0,
  },
  {
    symbol: "HDL",
    name: "Himalayan Distillery Ltd.",
    sector: "Manufacturing And Processing",
    listedShares: 26725000,
    paidUpCapital: 2672500000,
    eps: 28.5,
    bookValue: 198.4,
    pe: 51.2,
    pb: 7.35,
    roe: 14.8,
    roa: 9.6,
    dividendYield: 2.2,
    high52: 1850.0,
    low52: 1150.0,
  },
  {
    symbol: "NTC",
    name: "Nepal Doorsanchar Company Limited",
    sector: "Others",
    listedShares: 180000000,
    paidUpCapital: 18000000000,
    eps: 42.1,
    bookValue: 512.6,
    pe: 20.8,
    pb: 1.71,
    roe: 8.3,
    roa: 5.6,
    dividendYield: 4.6,
    high52: 980.0,
    low52: 790.0,
  },
  {
    symbol: "HRL",
    name: "Himalayan Reinsurance Limited",
    sector: "Others",
    listedShares: 100000000,
    paidUpCapital: 10000000000,
    eps: 14.8,
    bookValue: 156.4,
    pe: 42.5,
    pb: 4.02,
    roe: 9.8,
    roa: 3.4,
    dividendYield: 1.0,
    high52: 740.0,
    low52: 510.0,
  },
  {
    symbol: "CIT",
    name: "Citizen Investment Trust",
    sector: "Investment",
    listedShares: 53137500,
    paidUpCapital: 5313750000,
    eps: 24.2,
    bookValue: 242.0,
    pe: 88.5,
    pb: 8.85,
    roe: 10.2,
    roa: 1.8,
    dividendYield: 1.5,
    high52: 2450.0,
    low52: 1850.0,
  },
];

export const INITIAL_MARKET_PRICES: MarketPrice[] = [];

export const INITIAL_INDICES: MarketIndex[] = [];

/**
 * Generates deterministic realistic OHLCV historical candle series for any symbol
 */
export function generateHistoricalCandles(symbol: string, days: number = 60, basePrice?: number) {
  const resolvedBase = basePrice && basePrice > 0 ? basePrice : 100;
  const candles = [];
  const now = new Date();

  // Pseudo-random deterministic seed from symbol characters
  let seed = symbol.split("").reduce((acc, char) => acc + char.charCodeAt(0), 100);
  function pseudoRandom() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  let currentClose = resolvedBase * (1 - (days * 0.003));

  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    // Skip Saturdays (NEPSE is closed Friday/Saturday or Saturday/Sunday depending on calendar)
    const dayOfWeek = date.getDay();
    if (dayOfWeek === 6) continue; // Saturday NEPSE closed

    const drift = (pseudoRandom() - 0.48) * 0.035; // Slight bullish bias
    const open = Math.round(currentClose * (1 + (pseudoRandom() - 0.5) * 0.008) * 10) / 10;
    const close = Math.round(open * (1 + drift) * 10) / 10;
    const high = Math.round(Math.max(open, close) * (1 + pseudoRandom() * 0.018) * 10) / 10;
    const low = Math.round(Math.min(open, close) * (1 - pseudoRandom() * 0.018) * 10) / 10;
    const volume = Math.floor(10000 * (0.6 + pseudoRandom() * 1.2));
    const turnover = Math.round(volume * close);

    candles.push({
      date: date.toISOString().split("T")[0],
      open,
      high,
      low,
      close,
      volume,
      turnover,
    });

    currentClose = close;
  }

  // Ensure last candle matches current LTP
  if (candles.length > 0) {
    candles[candles.length - 1].close = resolvedBase;
  }

  return candles;
}
