# openFDA MCP by usefulapi

Search openFDA drug, device, food and adverse-event datasets. Hosted, no local install.

**Live endpoint:** `https://openfda.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://openfda.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http openfda https://openfda.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=openfda&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fopenfda.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "openfda": {
      "url": "https://openfda.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your email address and a 6-digit code.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/openfda/

<!-- connect:end (generated above, edit below) -->

This server needs **no credential** — openFDA is a public data source. On first
connect you log in with your email: we send a 6-digit code from `login@usefulapi.io`. The address
is used only to send the code; we keep a one-way hash of it as your account id, so your free calls
and your plan stay yours.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `openfda_search_drug_events` | read | Search drug adverse-event reports (FAERS) |
| `openfda_search_drug_labels` | read | Search drug product labels (SPL) |
| `openfda_search_drug_ndc` | read | Search the National Drug Code directory |
| `openfda_search_drug_recalls` | read | Search drug recall enforcement reports |
| `openfda_search_drugsfda` | read | Search Drugs@FDA approved products |
| `openfda_search_drug_shortages` | read | Search drug shortages |
| `openfda_search_device_events` | read | Search device adverse-event reports (MAUDE) |
| `openfda_search_device_510k` | read | Search 510(k) premarket clearances |
| `openfda_search_device_recalls` | read | Search device recalls |
| `openfda_search_device_classification` | read | Search device classification |
| `openfda_search_food_events` | read | Search food/supplement/cosmetic adverse events (CAERS) |
| `openfda_search_food_recalls` | read | Search food recall enforcement reports |
| `openfda_count` | read | Count/aggregate over an openFDA dataset |
| `openfda_query` | read | Query any openFDA endpoint (generic) |
| `openfda_usage_status` | meta | Usage status (free-tier meter) |
| `openfda_request_feature` | meta | Request a missing feature |
| `openfda_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `openfda_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/openfda/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `openfda_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `openfda_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `openfda_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
