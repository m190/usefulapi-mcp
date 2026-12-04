import { readFileSync } from "node:fs";

// The prices sold now (prices.json, US cents): the one copy for the site. manifest.json rows give only each plan's
// name, limit and billing unit (`scope`); since 2026-12-04 they carry no amounts, so a price change edits one file.
export const PRICES = JSON.parse(readFileSync(new URL("./prices.json", import.meta.url), "utf8"));
for (const k of ["pro_monthly", "pro_yearly", "plus_monthly", "plus_yearly"])
  if (!Number.isSafeInteger(PRICES[k]) || PRICES[k] <= 0) throw new Error(`prices.json: ${k} must be a whole number of cents above 0`);
const dollars = (cents) => `$${cents % 100 ? (cents / 100).toFixed(2) : cents / 100}`;

// Max (2026-12-04): sold on request (`<prefix>_upgrade` plan "max"), shown on /pricing/ only, not in each server's
// rows. Its limit is the meter's PLANS.max. Null when prices.json has no Max prices (then /pricing/ shows no Max).
export function maxPlan(prices = PRICES) {
  if (!Number.isSafeInteger(prices.max_monthly) || !Number.isSafeInteger(prices.max_yearly)) return null;
  return { plan: "Max", limit: "1,000,000 tool calls / month", monthly: dollars(prices.max_monthly), yearly: dollars(prices.max_yearly) };
}

// Puts the amounts into every server's Pro and Pro+ rows (monthly/yearly as "$15"); Free stays "$0". The key order
// (plan, limit, monthly, yearly, scope) is the one the rows had, so page hashes (lastmod.mjs) stay the same.
// build.mjs and codegen.mjs both call it: the pages and their sitemap dates see the same rows.
export function withPrices(servers, prices = PRICES) {
  for (const s of servers) {
    s.pricing = (s.pricing || []).map((row) => {
      const key = /^pro$/i.test(row.plan) ? "pro" : /^pro\+$/i.test(row.plan) ? "plus" : null;
      if (!key) return row;
      const { plan, limit, monthly: _m, yearly: _y, ...rest } = row; // an old amount in a row never wins over prices.json
      return { plan, limit, monthly: dollars(prices[`${key}_monthly`]), yearly: dollars(prices[`${key}_yearly`]), ...rest };
    });
  }
  return servers;
}

// The plans that every server shares (the /pricing/ page). Throws if the servers' plans differ in name, price or
// limit; the billing unit (`scope`) may differ, because each product page states its own.
export function sharedPlans(servers) {
  const key = (s) => JSON.stringify((s.pricing || []).map(({ plan, limit, monthly, yearly }) => ({ plan, limit, monthly, yearly })));
  const keys = new Set(servers.map(key));
  if (keys.size !== 1) throw new Error(`/pricing/ needs one shared plan list, but the manifest has ${keys.size} different ones`);
  const find = (re) => (servers[0].pricing || []).find((p) => re.test(p.plan));
  const ft = find(/^free$/i), pt = find(/^pro$/i), plus = find(/^pro\+$/i);
  if (!ft || !pt || !plus) throw new Error("/pricing/ needs Free, Pro and Pro+ plans in the manifest");
  return { ft, pt, plus };
}
