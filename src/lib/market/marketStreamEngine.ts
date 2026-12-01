// ============================================================================
// NEPSE Real-Time Market Stream Engine (live data backed)
// Polls the server's NEPSE live endpoints instead of simulating ticks.
// ============================================================================

import { MarketPrice, MarketIndex } from "@/types";
import { soundEngine } from "@/lib/audio/soundEngine";
import { StoredPriceAlert } from "@/lib/storage/portfolioStorage";

export interface MarketDepthLevel {
  orders: number;
  quantity: number;
  price: number;
}

export interface MarketDepth {
  symbol: string;
  bids: MarketDepthLevel[];
  asks: MarketDepthLevel[];
  totalBidQty: number;
  totalAskQty: number;
}

export interface MarketSessionStatus {
  status: "REGULAR" | "PRE_OPEN" | "CLOSED";
  label: string;
  nepalTime: string;
  timeRemaining: string;
  isSimulatedLive: boolean;
}

type MarketListener = (prices: MarketPrice[], indices: MarketIndex[], changedSymbols: { symbol: string; isUp: boolean }[]) => void;
type AlertTriggerListener = (alert: StoredPriceAlert, currentPrice: number) => void;

class MarketStreamEngine {
  private prices: MarketPrice[] = [];
  private indices: MarketIndex[] = [];
  private listeners: Set<MarketListener> = new Set();
  private alertListeners: Set<AlertTriggerListener> = new Set();
  private alerts: StoredPriceAlert[] = [];
  private timer: NodeJS.Timeout | null = null;
  private polling = true;

  constructor() {
    this.startPolling();
  }

  public getPrices(): MarketPrice[] {
    return this.prices;
  }

  public getStock(symbol: string): MarketPrice | undefined {
    return this.prices.find((s) => s.symbol.toUpperCase() === symbol.toUpperCase());
  }

  public getIndices(): MarketIndex[] {
    return this.indices;
  }

  public setAlerts(alerts: StoredPriceAlert[]) {
    this.alerts = alerts;
  }

  public subscribe(listener: MarketListener): () => void {
    this.listeners.add(listener);
    listener(this.prices, this.indices, []);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public subscribeAlerts(listener: AlertTriggerListener): () => void {
    this.alertListeners.add(listener);
    return () => {
      this.alertListeners.delete(listener);
    };
  }

  // Kept for compatibility; simulation is no longer supported.
  public setSimulationRunning(_running: boolean) {}
  public getSimulationRunning(): boolean {
    return false;
  }
  public setSimulationSpeed(_speed: 1 | 2 | 5) {}

  public getMarketDepth(symbol: string): MarketDepth {
    const stock = this.getStock(symbol) || this.prices[0] || ({ symbol, name: symbol, sector: "Others", ltp: 0, change: 0, changePercent: 0, open: 0, high: 0, low: 0, previousClose: 0, volume: 0, turnover: 0, transactions: 0, marketCap: 0, high52: 0, low52: 0, timestamp: new Date().toISOString(), status: "CLOSED" } as MarketPrice);
    const ltp = stock.ltp;
    const baseQty = Math.max(100, Math.floor(stock.volume / 200));

    const bids: MarketDepthLevel[] = [];
    let totalBid = 0;
    for (let i = 1; i <= 5; i++) {
      const price = Math.round((ltp - i * (ltp > 500 ? 1.0 : 0.5)) * 10) / 10;
      const qty = Math.floor(baseQty * (0.8 + Math.sin(i * 1.5) * 0.4 + (5 - i) * 0.2));
      const orders = Math.max(1, Math.floor(qty / 150));
      bids.push({ orders, quantity: qty, price });
      totalBid += qty;
    }

    const asks: MarketDepthLevel[] = [];
    let totalAsk = 0;
    for (let i = 1; i <= 5; i++) {
      const price = Math.round((ltp + i * (ltp > 500 ? 1.0 : 0.5)) * 10) / 10;
      const qty = Math.floor(baseQty * (0.7 + Math.cos(i * 1.2) * 0.4 + (5 - i) * 0.25));
      const orders = Math.max(1, Math.floor(qty / 160));
      asks.push({ orders, quantity: qty, price });
      totalAsk += qty;
    }

    return {
      symbol: stock.symbol,
      bids,
      asks,
      totalBidQty: totalBid,
      totalAskQty: totalAsk,
    };
  }

  public getSessionStatus(): MarketSessionStatus {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const nepTime = new Date(utc + 3600000 * 5.75);

    const day = nepTime.getDay();
    const hours = nepTime.getHours();
    const minutes = nepTime.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    const timeStr = nepTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    // NEPSE trading window per reference: Mon-Fri (day 1..5), 11:00-15:00 NPT
    const isTradingDay = day >= 1 && day <= 5;
    const isRegular = isTradingDay && totalMinutes >= 11 * 60 && totalMinutes < 15 * 60;

    if (isRegular) {
      const closeMinutes = 15 * 60 - totalMinutes;
      const h = Math.floor(closeMinutes / 60);
      const m = closeMinutes % 60;
      return {
        status: "REGULAR",
        label: "REGULAR SESSION (LIVE)",
        nepalTime: `${timeStr} NPT`,
        timeRemaining: `Closes in ${h}h ${m}m`,
        isSimulatedLive: false,
      };
    }
    return {
      status: "CLOSED",
      label: "MARKET CLOSED",
      nepalTime: `${timeStr} NPT`,
      timeRemaining: "Next session: Mon 11:00 AM",
      isSimulatedLive: false,
    };
  }

  private startPolling() {
    if (this.timer) clearInterval(this.timer);
    const run = () => this.refresh();
    run();
    this.timer = setInterval(run, 90_000);
  }

  private async refresh() {
    if (!this.polling) return;
    try {
      const res = await fetch("/api/market/stocks", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const newPrices: MarketPrice[] = Array.isArray(data.stocks) ? data.stocks : [];
      if (!newPrices.length) return;

      // ticker for indices
      try {
        const tRes = await fetch("/api/market/ticker", { cache: "no-store" });
        if (tRes.ok) {
          const tData = await tRes.json();
          if (Array.isArray(tData.indices)) this.indices = tData.indices;
        }
      } catch {
        // keep previous indices
      }

      const prevMap = new Map(this.prices.map((p) => [p.symbol, p.ltp]));
      const changedSymbols: { symbol: string; isUp: boolean }[] = [];
      for (const p of newPrices) {
        const prev = prevMap.get(p.symbol);
        if (prev !== undefined && prev !== p.ltp) {
          changedSymbols.push({ symbol: p.symbol, isUp: p.ltp > prev });
        }
      }

      this.prices = newPrices;

      // alert checking
      for (const p of newPrices) {
        this.checkAlerts(p.symbol, p.ltp);
      }

      if (changedSymbols.length > 0) {
        soundEngine.playTick(changedSymbols[0].isUp);
      }

      this.listeners.forEach((listener) => {
        listener([...this.prices], [...this.indices], changedSymbols);
      });
    } catch {
      // keep previous
    }
  }

  private checkAlerts(symbol: string, currentPrice: number) {
    if (!this.alerts || this.alerts.length === 0) return;
    this.alerts.forEach((alert) => {
      if (alert.symbol.toUpperCase() === symbol.toUpperCase() && !alert.triggered) {
        let isTriggered = false;
        if (alert.condition === "ABOVE" && currentPrice >= alert.targetPrice) isTriggered = true;
        else if (alert.condition === "BELOW" && currentPrice <= alert.targetPrice) isTriggered = true;
        if (isTriggered) {
          alert.triggered = true;
          soundEngine.playAlert();
          this.alertListeners.forEach((listener) => listener(alert, currentPrice));
        }
      }
    });
  }
}

export const marketStream = new MarketStreamEngine();