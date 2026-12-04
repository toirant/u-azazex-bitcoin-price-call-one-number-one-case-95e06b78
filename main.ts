// Bitcoin Price Call: One Number, One Case
// Writes a single 280-character-max forecast to /output/entry.txt.
// Target hour: 21:00 WIB (14:00 UTC) on 5 December 2026.
//
// The call is built from live market data pulled on 4 Dec 2026, ~07:15 UTC:
//   - BTC/USD $51,126, down 9.8% in 24h (CoinGecko)
//   - Kraken 24h: low $50,918.50, high $53,518.30, 24h VWAP $52,070
//   - Price is sitting on its 24h low with the VWAP overhead as resistance.
//
// The forecast: sellers keep control into the weekend, the $50,918 low
// breaks, and BTC settles just under the $50,000 round number at $49,850.
// The invalidation level is named so the call is falsifiable.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORECAST =
  "BTC/USD $49,850 at 21:00 WIB, 5 Dec 2026. " +
  "Bitcoin is down 9.8% in 24h to $51,126 and sits on its $50,918 low, " +
  "with the $52,070 24h VWAP overhead as resistance; " +
  "sellers break the low, then $50,000, into the weekend. " +
  "A reclaim of $52,070 voids the call.";

const MAX_CHARS = 280;

function main(): void {
  const text = FORECAST.trim();

  if (text.length === 0) {
    throw new Error("forecast is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `forecast is ${text.length} chars, over the ${MAX_CHARS} limit`,
    );
  }
  if (!text.includes("$49,850") || !text.includes("21:00 WIB")) {
    throw new Error("forecast must name the price and the target hour");
  }

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
