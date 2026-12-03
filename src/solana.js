'use strict';
/**
 * Minimal Solana JSON-RPC client (Node stdlib only).
 * Used for SPL mint facts that CoinGecko does not provide: mint/freeze
 * authority, total supply, and the largest token accounts (holder
 * concentration). Responses are disk-cached like the CoinGecko ones.
 */
const fs = require('fs');
const path = require('path');

const RPC_URL = process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com';
const CACHE_DIR = path.join(__dirname, '..', 'data', 'cache');
const DEFAULT_TTL = Number(process.env.CACHE_TTL_MS || 10 * 60 * 1000);

function cacheFile(key) {
  return path.join(CACHE_DIR, 'sol_' + key.replace(/[^a-z0-9_-]/gi, '_') + '.json');
}

async function rpc(method, params, { ttlMs = DEFAULT_TTL, force = false } = {}) {
  const key = method + '_' + JSON.stringify(params);
  const fp = cacheFile(key);
  if (!force && fs.existsSync(fp)) {
    try {
      const j = JSON.parse(fs.readFileSync(fp, 'utf8'));
      if (Date.now() - j.fetchedAt < ttlMs) {
        return { data: j.data, fetchedAt: j.fetchedAt, fromCache: true, url: RPC_URL, method };
      }
    } catch { /* fall through */ }
  }
  const res = await fetch(RPC_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  });
  if (!res.ok) throw new Error(`Solana RPC HTTP ${res.status} for ${method}`);
  const j = await res.json();
  if (j.error) throw new Error(`Solana RPC ${method}: ${JSON.stringify(j.error).slice(0, 300)}`);
  const fetchedAt = Date.now();
  fs.mkdirSync(CACHE_DIR, { recursive: true });
  fs.writeFileSync(fp, JSON.stringify({ fetchedAt, data: j.result }));
  return { data: j.result, fetchedAt, fromCache: false, url: RPC_URL, method };
}

/** Parsed mint account info: decimals, supply (raw), mint/freeze authority. */
async function getMintInfo(mint) {
  const r = await rpc('getAccountInfo', [mint, { encoding: 'jsonParsed' }]);
  const info = r.data && r.data.value && r.data.value.data && r.data.value.data.parsed
    ? r.data.value.data.parsed.info : null;
  if (!info) throw new Error(`No parsed mint account found for ${mint} (not an SPL mint?)`);
  return { info, fetchedAt: r.fetchedAt, url: r.url };
}

/** Top-N largest token accounts for a mint: [{address, uiAmount, share}]. */
async function getLargestHolders(mint) {
  const r = await rpc('getTokenLargestAccounts', [mint]);
  const list = (r.data && r.data.value) || [];
  return { holders: list, fetchedAt: r.fetchedAt, url: r.url };
}

module.exports = { rpc, getMintInfo, getLargestHolders, RPC_URL };
