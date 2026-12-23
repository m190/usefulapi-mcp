# Agicap MCP by usefulapi

Use your [Agicap](https://agicap.com/en/) account from Claude, Cursor, or any MCP client. Read organizations, entities, invoices, receivables aging and bank journal exports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://agicap.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://agicap.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http agicap https://agicap.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=agicap&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fagicap.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "agicap": {
      "url": "https://agicap.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Agicap credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/agicap/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **client ID** and a **client secret** from an Agicap Public API client (created in your Agicap API settings with the scope `agicap:public-api`). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `agicap_list_organizations` | read | List organizations |
| `agicap_list_entities` | read | List entities |
| `agicap_list_suppliers` | read | List suppliers |
| `agicap_list_clients` | read | List clients |
| `agicap_list_connections` | read | List data connections |
| `agicap_list_client_invoices` | read | List client invoices |
| `agicap_list_supplier_invoices` | read | List supplier invoices |
| `agicap_list_not_verified_invoices` | read | List invoices not yet verified |
| `agicap_list_inbox_documents` | read | List inbox documents |
| `agicap_list_bank_journal_exports` | read | List bank journal exports |
| `agicap_get_bank_journal_export` | read | Get a bank journal export |
| `agicap_receivables_report` | read | Receivables aging report |
| `agicap_usage_status` | meta | Usage status (free-tier meter) |
| `agicap_request_feature` | meta | Request a missing feature |
| `agicap_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `agicap_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/agicap/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `agicap_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `agicap_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `agicap_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
