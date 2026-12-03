# Due-Diligence Memo — USDC (USDC)

Generated: 2026-12-03T11:09:10.067Z
Solana mint: `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`
CoinGecko id: `usd-coin` · market-cap rank #4

## Verdict
**Score: 76 points / 100 — LOWER RISK PROFILE — passes most checks; still verify the flagged items yourself.**

| Section | Weight | Points |
|---|---|---|
| Market & liquidity | 30 | 30 |
| Price behaviour | 20 | 20 |
| Holder concentration | 25 | 12.5 |
| Mint & freeze safety | 15 | 3.8 |
| Community interest | 10 | 10 |

## Key figures
- Price: $0.999 (24h -0.1%, 30d -0.0%)
- Market cap: $68,336,758,637 · FDV: $68,399,297,314 · 24h volume: $19,017,506,765
- ATH: $1.043 (-4.3% from ATH)
- 90d annualised volatility: 0% · max drawdown 90d: -0.1% (91 daily closes)
- Holder concentration: top-1 21.9% · top-10 36.8% · top-20 n/a (source publishes top 10 accounts) of supply
- Mint authority: BJE5MMbqXjVwjAF7oxwPYXnTXDyspzZyt4vwenNw5ruG · Freeze authority: 7dGbd2QZcCKcTndnHcTL8q7SMVXAkp688NTQYwrRCrar · decimals 6

## Checklist
| Check | Section | Status | Detail |
|---|---|---|---|
| Market capitalisation | Market & liquidity | PASS | ≥ $1B — large-cap for a Solana token. |
| 24h volume / market cap | Market & liquidity | PASS | 27.83% daily turnover (pass ≥ 5%, warn ≥ 1%). |
| Listed markets (tickers) | Market & liquidity | PASS | Distinct trading pairs reported by CoinGecko (pass ≥ 50, warn ≥ 10). |
| Annualised volatility (90d) | Price behaviour | PASS | 0% annualised from daily log returns (pass ≤ 80%, warn ≤ 150%). |
| Max drawdown (90d) | Price behaviour | PASS | -0.1% peak-to-trough in the last 90 days (pass ≥ −30%, warn ≥ −60%). |
| 30d price change | Price behaviour | INFO | -0.0% over 30 days (informational, not scored as good/bad). |
| Top-10 accounts share of supply | Holder concentration | WARN | 36.8% of supply sits in the 10 largest token accounts (pass ≤ 35%, warn ≤ 60%). Largest *accounts* include exchange, LP and custody wallets — an upper bound on holder concentration, not a count of people. |
| Largest account share | Holder concentration | WARN | 21.9% in the single largest account (pass ≤ 15%, warn ≤ 30%). Largest *accounts* include exchange, LP and custody wallets — an upper bound on holder concentration, not a count of people. |
| Mint authority | Mint & freeze safety | FAIL | ACTIVE (BJE5MMbqXjVwjAF7oxwPYXnTXDyspzZyt4vwenNw5ruG) — supply can be inflated by the authority holder. |
| Freeze authority | Mint & freeze safety | WARN | ACTIVE (7dGbd2QZcCKcTndnHcTL8q7SMVXAkp688NTQYwrRCrar) — the authority can freeze token accounts. |
| CoinGecko watchlist users | Community interest | PASS | 262,956 users track this token on CoinGecko (pass ≥ 100k, warn ≥ 10k). |
| CoinGecko sentiment votes (up) | Community interest | INFO | 25% of CoinGecko votes are positive (informational — vote counts can be small). |

## Notes & caveats
- Largest token accounts include exchange, liquidity-pool and custody wallets; concentration figures are an upper bound, not a count of individual holders.
- Scores are a transparent rules checklist over public data — a research aid, not investment advice.
- Data: CoinGecko API and Solana mainnet RPC. Figures are as of the fetch timestamps listed under Sources.

## Sources
- CoinGecko coin by Solana contract: https://pro-api.coingecko.com/api/v3/coins/solana/contract/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v — fetched 2026-12-03T11:08:06.497Z (disk cache)
- CoinGecko market_chart 90d: https://pro-api.coingecko.com/api/v3/coins/usd-coin/market_chart?vs_currency=usd&days=90 — fetched 2026-12-03T11:08:06.772Z (disk cache)
- Solana RPC getAccountInfo (mint): https://api.mainnet-beta.solana.com — fetched 2026-12-03T11:08:07.079Z
- CoinGecko onchain top_holders: https://pro-api.coingecko.com/api/v3/onchain/networks/solana/tokens/EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v/top_holders — fetched 2026-12-03T11:08:20.219Z (disk cache)

Data provided by CoinGecko API and Solana mainnet RPC.