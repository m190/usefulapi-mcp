import { readFileSync } from "node:fs";

// The prices sold now (prices.json, US cents): the one copy for the site. manifest.json rows give only each plan's
// name, limit and billing unit (`scope`); since 2026-12-04 they carry no amounts, so a price change edits one file.
export const PRICES = JSON.parse(readFileSync(new URL("./prices.json", import.meta.url), "utf8"));
for (const k of ["pro_monthly", "pro_yearly", "plus_monthly", "plus_yearly"])
  if (!Number.isSafeInteger(PRICES[k]) || PRICES[k] <= 0) throw new Error(`prices.json: ${k} must be a whole number of cents above 0`);
const dollars = (cents) => `$${cents % 100 ? (cents / 100).toFixed(2) : cents / 100}`;

// Team (tier key max; named Max 2026-12-04..12-19, then Team with 100,000 calls): `<prefix>_upgrade` plan "team", not in
// the servers' manifest rows. Its limit is the meter's PLANS.max. Null when prices.json has no max_* prices.
export function maxPlan(prices = PRICES) {
  if (!Number.isSafeInteger(prices.max_monthly) || !Number.isSafeInteger(prices.max_yearly)) return null;
  return { plan: "Team", limit: "100,000 tool calls / month", monthly: dollars(prices.max_monthly), yearly: dollars(prices.max_yearly) };
}

// Connections per account and server (user 2026-12-19; the meter owns them: usefulapi-meter src/plans.ts). Free is a
// notice only. Until 2026-12-31 every limit is a notice; then subs created from 2026-12-19 12:00 UTC on 2027-01-01, older ones on 2027-02-01.
export const CONNECTIONS = { Free: 2, Pro: 3, "Pro+": 5, Team: 15 };
export const connectionsOf = (p) => CONNECTIONS[p?.plan] ?? null;
// Extra connections for Team (2026-12-19) and Pro+ (2026-12-30; = usefulapi-meter src/plans.ts EXTRA, Stripe usefulapi_team_extra_*): billed on the plan's subscription.
export const EXTRA = { monthly: 5, yearly: 50, calls: 5000, max: 35 };
// Vendor accounts (sites, companies) one connection can use, on the servers in ACCOUNT_SERVERS (user 2026-12-24; = usefulapi-meter
// src/plans.ts TIERS.accounts and EXTRA_ACCOUNT, Stripe usefulapi_account_extra_*): billed on the Pro+ or Team subscription.
export const ACCOUNTS = { Free: 1, Pro: 1, "Pro+": 3, Team: 10 };
export const EXTRA_ACCOUNT = { monthly: 10, yearly: 100 };
// = the fleet products with `login.accounts` in product.ts.
export const ACCOUNT_SERVERS = [
  "acuity-scheduling", "agencybloc", "bloomerang", "boxhero", "buildium", "bukku", "cin7-core", "copper", "deputy",
  "edesk", "enchant", "encircle", "exaktime", "finale-inventory", "follow-up-boss", "freshdesk", "freshsales",
  "hdphotohub", "hostaway", "housecall-pro", "inventory-planner", "jackrabbit-class", "jobnimbus", "keycrm",
  "less-annoying-crm", "lexware-office", "linnworks", "loox", "loyverse", "mailchimp", "manychat", "mindbody",
  "neon-crm", "nocrm-io", "oxygen-pelatologio", "php-point-of-sale", "propstack", "rackbeat", "recruitee",
  "rotacloud", "salesdrive", "service-fusion", "servicebridge", "servicemonster", "sevdesk", "shiftbase",
  "shopmonkey", "shoprenter", "simpletexting", "smartbill", "smartmoving", "smoobu", "stel-order", "street-co-uk",
  "tamigo", "teamup-calendar", "telegram", "text-request", "transdirect", "unleashed-software", "wefact",
  "woocommerce",
];
export const extraText = () => `extra connections $${EXTRA.monthly}/month ($${EXTRA.yearly}/year) each, +${EXTRA.calls.toLocaleString("en-US")} calls each`;
export const connectionsText = (p) => (connectionsOf(p) ? `up to ${connectionsOf(p)} connections${p.plan === "Team" || p.plan === "Pro+" ? `; ${extraText()}` : ""}` : "");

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
