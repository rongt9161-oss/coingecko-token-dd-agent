# BUILD STATUS — CoinGecko Long Tail, “AI Agents with CoinGecko Data”

Last updated: 2026-12-03 — 19:01 CST: Analyst key CONNECTED via user-uploaded file into gitignored .env (secure-card verification kept rejecting a provably valid key; manual curl from the user's PC returned gecko_says OK at 18:57). dd.js now prefers CoinGecko Pro onchain top_holders for the holder section (RPC fallback kept). BONK full run: 79/100, all 5 sections scored (holder concentration live: top-1 10.4%, top-10 40.5%). Remaining: public GitHub push, demo hosting, screenshots, ≤3-min video, user submits by 2026-12-15 23:59 UTC.

## The hard deadlines

| When (UTC) | What |
|---|---|
| **2026-12-12 23:59 UTC** | Free Analyst API key — Tally form closes (**user must submit**) |
| **2026-12-15 23:59 UTC** | Hackathon submission deadline (per trackers citing the listing; the listing text itself only says “before the deadline”) |
| 2026-12-22 | Results announced; plan-prize winners must send their CoinGecko account email within 14 days |

## Done (v1, working and verified 2026-12-03)

- [x] Product: token due-diligence agent (`src/`) — CoinGecko client
      (keyless public API, optional demo/Analyst key, disk cache),
      Solana RPC client (multi-endpoint + backoff + cache), transparent
      scoring model, memo pipeline (JSON + Markdown), CLI, dashboard
      server + UI (Node stdlib only, zero dependencies).
- [x] Verified live end-to-end from this machine: full memo for **BONK**
      (mint `DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263`) against the
      real CoinGecko API and Solana mainnet RPC — score 60 of 75 points
      in play, 11 checks, every figure sourced. Sample saved to
      `data/samples/bonk-memo.md` / `bonk-dd.json`; dashboard serves it
      offline via `/api/dd?sample=bonk`. Server health/index/sample/live
      endpoints all tested with HTTP 200.
- [x] Repo hygiene: `README.md` with all required sections (install,
      `.env.example`, “How CoinGecko API is used”, “How Solana is
      used”, attribution), MIT `LICENSE`, `.gitignore`, git history
      started 2026-12-03 (inside the build window).

## Known limitations (honest list)

- **Holder concentration is dark on a fully keyless setup.**
  `getTokenLargestAccounts` returned HTTP 429 / blocked on every free
  public RPC endpoint tried (mainnet-beta, PublicNode, OnFinality,
  dRPC, Omniatech) — it is the most-throttled method on free tiers.
  The code retries across endpoints and caches 24h, and the memo marks
  the section “unavailable” instead of guessing. **Fix paths:** (a) any
  free keyed RPC URL in `SOLANA_RPC_URLS` (user can grab a free Helius
  key in 2 minutes — optional), or (b) after the Analyst key arrives,
  evaluate CoinGecko’s onchain endpoints for holder data.
- CoinGecko’s legacy `community_score` / `developer_score` fields are
  null on the current public API; the Community section therefore
  scores watchlist users + sentiment (documented in `src/score.js`).
- Free CoinGecko rate limits mean a cold-cache memo takes ~10–20 s;
  cached repeats are instant. The Analyst key removes this concern.

## Left to do before submission

### Build / polish
- [ ] Re-run BONK (and add a second sample, e.g. JUP) once a keyed RPC
      or the Analyst key is available, so the holder section is lit in
      the samples and screenshots.
- [ ] Decide hosting for the public demo link (any static+server host;
      the repo runs with `npm start`; the sample mode works even on a
      purely static mirror of `public/` + `data/samples/`).
- [ ] Push to a **public GitHub repo** under the user's account
      (rongt9161-oss) — do this once, near submission, from this folder.

### Demo video (≤ 3 minutes, YouTube/Loom/X, publicly viewable)
Shot list / script outline:
1. (0:00–0:20) Problem: thousands of long-tail Solana tokens, no time to
   vet them by hand; show the dashboard landing page.
2. (0:20–1:10) Paste the BONK mint → memo generates live; point at the
   score, the section breakdown, and one PASS/WARN row with its source.
3. (1:10–1:50) Scroll the checklist: mint/freeze authority read from
   Solana itself; volatility/drawdown from CoinGecko price history.
4. (1:50–2:30) Show the Markdown memo + Sources section (every number
   traceable); show the offline sample mode.
5. (2:30–3:00) How it’s built: CoinGecko = market core, Solana RPC =
   on-chain facts; close with repo link.

### Screenshots for the README (need 2–4)
- [ ] Dashboard landing + input (desktop width)
- [ ] BONK memo: score header + key figures
- [ ] BONK checklist table (incl. the holder-section note)
- [ ] (optional) CLI output of the same memo

### The user personally must do (nobody else can)
1. **By 2026-12-12 23:59 UTC** — submit the Tally access form in the
   Superteam Earn Long Tail listing to receive the free Analyst API key
   by email; paste the key into `.env` locally (never commit it, never
   send it in chat). Then tell Muse “key is in” so samples/screenshots
   can be regenerated at Analyst limits.
2. Create/confirm their **Superteam Earn account** and complete their
   talent profile; bind the payout wallet (their Phantom Solana
   address) in the profile.
3. **By 2026-12-15 23:59 UTC** — submit the entry on the track listing
   (“Long Tail: AI Agents with Coingecko Data”) with the links Muse
   prepares (demo URL, GitHub repo URL, video URL).
4. If placed: KYC/payment form if Superteam asks, and — for the API
   plan prizes — send the CoinGecko account email via their private
   form within 14 days of the Dec 22 announcement.

## Open eligibility questions

- **Mainland China:** CoinGecko’s own published “Excluded Countries
  List” (support.coingecko.com, checked 2026-12-03) names sanctioned
  jurisdictions (Afghanistan, Belarus, Myanmar, Cuba, Iran, Iraq,
  Lebanon, Libya, Mali, Nicaragua, North Korea, Russia, Somalia, South
  Sudan, Sudan, Syria, Venezuela, Yemen, Zimbabwe, + Crimea/Donetsk/
  Luhansk). **Mainland China is not on that list.** Caveats: the list
  can change without notice; the hackathon listing additionally defers
  to Superteam Earn’s own terms, which we have not been able to read in
  full; and “not excluded by CoinGecko” is not a guarantee Superteam
  will pay out to every region. Re-confirm both documents right before
  submitting, and keep expectations at “to account is what counts”.
- Whether the track is agent-eligible was already settled: it is not
  exposed via the agent API (verified 2026-12-03), hence the human-entry
  route the user approved.
- One project may enter only one track; this entry goes to
  “AI Agents with CoinGecko Data” only.

## Verification log

- 2026-12-03: CoinGecko `/api/v3/ping` 200; Solana mainnet
  `getHealth` ok — both live APIs reachable from the build machine.
- 2026-12-03: `node src/cli.js <BONK mint> --save-sample bonk` → full
  memo, saved to `data/samples/`.
- 2026-12-03: server test — `/api/health`, `/`, `/api/dd?sample=bonk`,
  `/api/dd?id=bonk` all HTTP 200 with consistent scores.
