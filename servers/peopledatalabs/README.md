# People Data Labs MCP by usefulapi

Enrich and search people and companies, resolve identities, and enrich IPs — from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your People Data Labs API key.

**Live endpoint:** `https://peopledatalabs.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/peopledatalabs

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://peopledatalabs.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http peopledatalabs https://peopledatalabs.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=peopledatalabs&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpeopledatalabs.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "peopledatalabs": {
      "url": "https://peopledatalabs.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your People Data Labs credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/peopledatalabs/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your People Data Labs API key. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `pdl_person_enrich` | read | Enrich a person |
| `pdl_person_identify` | read | Identify a person |
| `pdl_person_bulk_enrich` | read | Enrich many people |
| `pdl_person_search` | read | Search people |
| `pdl_company_enrich` | read | Enrich a company |
| `pdl_company_search` | read | Search companies |
| `pdl_ip_enrich` | read | Enrich an IP address |
| `pdl_autocomplete` | read | Autocomplete search values |
| `pdl_job_posting_search` | read | Search job postings |
| `peopledatalabs_usage_status` | meta | Usage status (free-tier meter) |
| `peopledatalabs_request_feature` | meta | Request a missing feature |
| `peopledatalabs_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `peopledatalabs_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/peopledatalabs/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `peopledatalabs_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `peopledatalabs_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `peopledatalabs_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
