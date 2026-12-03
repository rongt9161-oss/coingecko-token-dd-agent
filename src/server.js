'use strict';
/**
 * Dashboard server (Node stdlib http only).
 *
 *   GET /                      dashboard UI
 *   GET /api/dd?mint=<addr>    run due diligence for a Solana mint
 *   GET /api/dd?id=<cg-id>     run due diligence for a CoinGecko id
 *   GET /api/dd?sample=bonk    serve the pre-generated sample memo (offline)
 *   GET /api/health            {ok:true}
 *
 * Loads a tiny .env (KEY=VALUE lines) if present — no dependencies.
 */
const fs = require('fs');
const path = require('path');
const http = require('http');

const envFile = path.join(__dirname, '..', '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

const { runDueDiligence } = require('./dd');
const PORT = Number(process.env.PORT || 8787);
const PUBLIC = path.join(__dirname, '..', 'public');
const SAMPLES = path.join(__dirname, '..', 'data', 'samples');

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.md': 'text/markdown; charset=utf-8' };

function send(res, code, body, type = 'application/json') {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(typeof body === 'string' ? body : JSON.stringify(body));
  res.writeHead(code, { 'content-type': type, 'content-length': buf.length });
  res.end(buf);
}

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  try {
    if (u.pathname === '/api/health') return send(res, 200, { ok: true, ts: new Date().toISOString() });

    if (u.pathname === '/api/dd') {
      const sample = u.searchParams.get('sample');
      if (sample) {
        const fp = path.join(SAMPLES, sample.replace(/[^a-z0-9_-]/gi, '') + '-dd.json');
        if (!fs.existsSync(fp)) return send(res, 404, { error: `No sample named ${sample}` });
        return send(res, 200, fs.readFileSync(fp), 'application/json');
      }
      const input = u.searchParams.get('mint') || u.searchParams.get('id');
      if (!input) return send(res, 400, { error: 'Pass ?mint=<solana-mint-address> or ?id=<coingecko-id>' });
      const memo = await runDueDiligence(input.trim(), { force: u.searchParams.get('fresh') === '1' });
      return send(res, 200, memo);
    }

    // static files
    let rel = u.pathname === '/' ? 'index.html' : u.pathname.slice(1);
    const fp = path.join(PUBLIC, rel);
    if (!fp.startsWith(PUBLIC) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
      return send(res, 404, 'Not found', 'text/plain');
    }
    return send(res, 200, fs.readFileSync(fp), MIME[path.extname(fp)] || 'application/octet-stream');
  } catch (e) {
    return send(res, 502, { error: String(e.message || e) });
  }
});

server.listen(PORT, () => {
  console.log(`DD agent dashboard on http://localhost:${PORT}`);
});
