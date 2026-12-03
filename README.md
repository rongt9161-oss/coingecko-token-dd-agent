# Token Due-Diligence Agent

An AI-agent-style research tool for the **CoinGecko “Long Tail” hackathon**,
track **“Long Tail: AI Agents with CoinGecko Data”** (Superteam Earn).

Give it a token — a **Solana mint address** or a CoinGecko coin id — and it
produces a **due-diligence memo**: live market data from the CoinGecko API,
mint/holder facts read directly from the Solana blockchain, a transparent
rules checklist with a 0–100 score, and a source citation (endpoint +
timestamp) for every figure. No black box: every check shows its measured
value, its threshold, and where the number came from.

> Research aid only. Nothing here is investment advice.

## Demo

- **Hosted demo (read-only):** https://rongt9161-oss.github.io/coingecko-token-dd-agent/
  — ships three full reports generated live by the agent (CoinGecko Pro +
  Solana RPC, 2026-12-03). Live lookups for other tokens run in the
  local app.
- **Live dashboard:** `npm start`, then open http://localhost:8787
  (paste a mint address → full memo; or load the bundled offline sample).
- **Sample memos (generated 2026-12-03):**
  [BONK · 79/100](data/samples/bonk-memo.md) ·
  [JUP · 66/100](data/samples/jup-memo.md) (holder concentration flagged) ·
  [USDC · 76/100](data/samples/usdc-memo.md) (mint & freeze authorities
  still active — the checklist flags even the #4 token when the contract
  keeps admin control; it measures contract control, not brand trust)
- **Demo video:** https://www.youtube.com/watch?v=0pdJ1GG7IyU (2:44, unlisted) — a real live run of the agent producing the BONK report.
- **Screenshots:** (from the live BONK run, 2026-12-03)

![Dashboard — score and key figures](docs/images/01-dashboard-score.png)
![Score breakdown](docs/images/02-score-breakdown.png)
![Transparent checklist with thresholds](docs/images/03-checklist.png)
![Memo and sources](docs/images/04-memo-sources.png)

## What it checks

| Section | Weight | Signals |
|---|---|---|
| Market & liquidity | 30 | Market cap tier, 24h volume / market-cap turnover, number of listed markets |
| Price behaviour | 20 | 90d annualised volatility and max drawdown from CoinGecko price history |
| Holder concentration | 25 | Top-1 / top-10 / top-20 token-account shares of supply (CoinGecko Pro onchain top_holders; Solana RPC fallback) |
| Mint & freeze safety | 15 | Whether the SPL mint/freeze authorities are renounced |
| Community interest | 10 | CoinGecko watchlist users, sentiment votes |

Scoring is a fixed, published ruleset (`src/score.js`): pass = full points,
warn = half, fail = zero; informational checks are listed but not scored.
Sections whose data source is unavailable are excluded and the memo says
so — the score is always shown with the number of points actually in play.

## Install & run

Requirements: Node.js ≥ 18 (no npm dependencies — standard library only).

```bash
git clone <this-repo> && cd coingecko-longtail
cp .env.example .env        # optional: add your CoinGecko API key
npm start                   # dashboard on http://localhost:8787
```

Or from the command line:

```bash
node src/cli.js DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263   # BONK by mint
node src/cli.js jupiter-exchange-solana                          # …or by CoinGecko id
```

API endpoints of the local server:

- `GET /api/dd?mint=<address>` / `GET /api/dd?id=<coingecko-id>` — run a memo (JSON, includes Markdown)
- `GET /api/dd?sample=bonk` — pre-generated sample memo, works fully offline
- `GET /api/health`

Without any API key the app uses the free public CoinGecko API and the
public Solana RPC; responses are cached on disk for 10 minutes
(holder data: 24h) to respect rate limits. With the free hackathon
Analyst key (see `.env.example`) the same code sends the key and limits
rise accordingly.

**Known free-tier limitation:** `getTokenLargestAccounts` is throttled
hard on every free public Solana RPC endpoint, so the holder-concentration
section can come back “unavailable” on a keyless setup (the memo states
this openly rather than inventing numbers). Point `SOLANA_RPC_URLS` at
any keyed RPC endpoint (free Helius/QuickNode keys work) and the section
lights up.

## How CoinGecko API is used

CoinGecko is the market-data core of the product — the agent cannot
produce a memo without it. Endpoints used (public/demo API, `api.coingecko.com/api/v3`):

- `GET /coins/solana/contract/{mint}` — resolve a Solana mint to a coin:
  profile, market data (price, market cap, FDV, 24h volume, ATH),
  supplies, tickers (listed-market count), watchlist and sentiment stats.
- `GET /coins/{id}` — the same profile when the user starts from a
  CoinGecko id; also yields the Solana contract address via `platforms`.
- `GET /coins/{id}/market_chart?vs_currency=usd&days=90` — 90 days of
  price history, reduced to daily closes to compute annualised
  volatility and maximum drawdown.

Every response is timestamped and cited in the memo's Sources section.
If `COINGECKO_API_KEY` is set (Demo/Analyst key), it is sent as the
`x-cg-demo-api-key` header. Data provided by CoinGecko — this project
follows CoinGecko's API terms and branding/attribution guidance wherever
its data is displayed.

## How Solana is used

Solana supplies the on-chain facts CoinGecko does not have, read directly
from mainnet via JSON-RPC (`src/solana.js`):

- `getAccountInfo` (jsonParsed) on the mint account — decimals, total
  supply, and crucially the **mint authority** and **freeze authority**:
  whether anyone can still inflate the supply or freeze holders.
- `getTokenLargestAccounts` — the 20 largest token accounts, converted
  into top-1/10/20 shares of supply for the holder-concentration checks.
  (The memo always notes these are *accounts* — exchanges, LPs, custody —
  so concentration is an upper bound, not a headcount.)

Endpoints are configurable (`SOLANA_RPC_URL`, `SOLANA_RPC_URLS`) and are
tried in order with backoff, because free public RPCs throttle the
largest-accounts method aggressively.

## Project structure

```
src/coingecko.js   CoinGecko client (keyless or demo key, disk cache)
src/solana.js      Solana JSON-RPC client (multi-endpoint, backoff, cache)
src/score.js       Transparent checklist + weighted scoring model
src/dd.js          Pipeline: gather → score → memo (JSON + Markdown)
src/server.js      Dashboard server (stdlib http)
src/cli.js         Command-line memo generator / sample builder
public/index.html  Dashboard UI (works offline with the sample memo)
data/samples/      Pre-generated sample memo (BONK) for offline demos
```

## Built for the hackathon

This is a new project, created entirely inside the Long Tail build
window (1–15 December 2026) for the “AI Agents with CoinGecko Data”
track. It is not a reskin of any earlier project. (Our earlier make.fun
“token radar” prototype explored a similar theme with fictional offline
data; none of its code or data is used here — this build is a fresh,
live-data implementation written for this hackathon.)

## License

MIT — see `LICENSE`.
