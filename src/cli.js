'use strict';
/** CLI: node src/cli.js <solana-mint | coingecko-id> [--save-sample <name>] */
const fs = require('fs');
const path = require('path');

const envFile = path.join(__dirname, '..', '.env');
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

const { runDueDiligence } = require('./dd');

(async () => {
  const input = process.argv[2];
  if (!input) { console.error('usage: node src/cli.js <mint|id> [--save-sample <name>]'); process.exit(2); }
  const memo = await runDueDiligence(input);
  console.log(memo.markdown);
  const si = process.argv.indexOf('--save-sample');
  if (si > 0 && process.argv[si + 1]) {
    const name = process.argv[si + 1].replace(/[^a-z0-9_-]/gi, '');
    const dir = path.join(__dirname, '..', 'data', 'samples');
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, `${name}-dd.json`), JSON.stringify(memo, null, 2));
    fs.writeFileSync(path.join(dir, `${name}-memo.md`), memo.markdown);
    console.error(`\n[saved sample to data/samples/${name}-dd.json and ${name}-memo.md]`);
  }
})().catch((e) => { console.error('ERROR:', e.message); process.exit(1); });
