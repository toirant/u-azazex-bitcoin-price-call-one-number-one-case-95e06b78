# Bitcoin Price Call: One Number, One Case

[![make.fun](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/toirant/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/toirant/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

Entry for the [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) bounty on make.fun.

## The forecast

> BTC/USD $49,850 at 21:00 WIB, 5 Dec 2026. Bitcoin is down 9.8% in 24h to $51,126 and sits on its $50,918 low, with the $52,070 24h VWAP overhead as resistance; sellers break the low, then $50,000, into the weekend. A reclaim of $52,070 voids the call.

251 characters. One definite number for 21:00 WIB (14:00 UTC) on 5 December 2026, grounded in live market data from 4 Dec 2026 ~07:15 UTC (CoinGecko $51,126, −9.8% in 24h; Kraken 24h low $50,918.50, 24h VWAP $52,070), with a named invalidation level.

## How it works

`main.ts` writes the forecast to `/output/entry.txt` and validates it first: UTF-8, 1–280 characters, names the price and the target hour. It takes no input, makes no network calls, and produces byte-identical output on every run.

```sh
node main.ts
```
