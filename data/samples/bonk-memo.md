# Due-Diligence Memo — Bonk (BONK)

Generated: 2026-12-03T09:02:34.242Z
Solana mint: `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263`
CoinGecko id: `bonk` · market-cap rank #158

## Verdict
**Score: 60 points (of 75 available — sections without data are excluded, see checklist) — MIXED PROFILE — material risks flagged below; deeper manual review warranted.**

| Section | Weight | Points |
|---|---|---|
| Market & liquidity | 30 | 25 |
| Price behaviour | 20 | 10 |
| Holder concentration | 25 | n/a |
| Mint & freeze safety | 15 | 15 |
| Community interest | 10 | 10 |

## Key figures
- Price: $0.00000207 (24h -4.7%, 30d -24.7%)
- Market cap: $182,257,026 · FDV: $182,257,026 · 24h volume: $22,074,875
- ATH: $0.0000582 (-96.4% from ATH)
- 90d annualised volatility: 90% · max drawdown 90d: -48.6% (91 daily closes)
- Mint authority: renounced (null) · Freeze authority: renounced (null) · decimals 5

## Checklist
| Check | Section | Status | Detail |
|---|---|---|---|
| Market capitalisation | Market & liquidity | WARN | $100M–$1B — mid-cap, thinner books. |
| 24h volume / market cap | Market & liquidity | PASS | 12.11% daily turnover (pass ≥ 5%, warn ≥ 1%). |
| Listed markets (tickers) | Market & liquidity | PASS | Distinct trading pairs reported by CoinGecko (pass ≥ 50, warn ≥ 10). |
| Annualised volatility (90d) | Price behaviour | WARN | 90% annualised from daily log returns (pass ≤ 80%, warn ≤ 150%). |
| Max drawdown (90d) | Price behaviour | WARN | -48.6% peak-to-trough in the last 90 days (pass ≥ −30%, warn ≥ −60%). |
| 30d price change | Price behaviour | INFO | -24.7% over 30 days (informational, not scored as good/bad). |
| Mint authority | Mint & freeze safety | PASS | Renounced — no one can mint new supply. |
| Freeze authority | Mint & freeze safety | PASS | Renounced — holders cannot be frozen out of their tokens. |
| CoinGecko watchlist users | Community interest | PASS | 209,914 users track this token on CoinGecko (pass ≥ 100k, warn ≥ 10k). |
| CoinGecko sentiment votes (up) | Community interest | INFO | 100% of CoinGecko votes are positive (informational — vote counts can be small). |
| Holder concentration data | Holder concentration | INFO | Largest-accounts lookup unavailable this run (Solana RPC getTokenLargestAccounts failed on 1 endpoint(s): HTTP 429). Free public RPC endpoints throttle getTokenLargestAccounts hard; set a keyed RPC in SOLANA_RPC_URLS to enable this section. Section excluded from the score. |

## Notes & caveats
- Largest token accounts include exchange, liquidity-pool and custody wallets; concentration figures are an upper bound, not a count of individual holders.
- Scores are a transparent rules checklist over public data — a research aid, not investment advice.
- Data: CoinGecko API and Solana mainnet RPC. Figures are as of the fetch timestamps listed under Sources.

## Sources
- CoinGecko coin by Solana contract: https://api.coingecko.com/api/v3/coins/solana/contract/DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263 — fetched 2026-12-03T08:58:51.935Z (disk cache)
- CoinGecko market_chart 90d: https://api.coingecko.com/api/v3/coins/bonk/market_chart?vs_currency=usd&days=90 — fetched 2026-12-03T08:58:52.469Z (disk cache)
- Solana RPC getAccountInfo (mint): https://api.mainnet-beta.solana.com — fetched 2026-12-03T08:58:52.979Z

Data provided by CoinGecko API and Solana mainnet RPC.