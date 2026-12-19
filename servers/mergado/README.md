# Mergado MCP by usefulapi

Use your [Mergado](https://www.mergado.com) account from Claude, Cursor, or any MCP client. Reads online stores, projects, products, rules, import logs and feed audits, and marks a product for a rule re-run. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mergado.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mergado.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mergado https://mergado.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mergado&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmergado.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mergado": {
      "url": "https://mergado.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mergado credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mergado/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Mergado personal access token** (prefix `mergado_pat_`; in Mergado Editor: profile → API and Access → Create token, with the Read user data permission, plus only the other permissions and online stores this server needs). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mergado_get_user` | read | Get my Mergado user |
| `mergado_list_eshops` | read | List online stores |
| `mergado_get_eshop` | read | Get online store |
| `mergado_get_eshop_stats` | read | Get online store statistics |
| `mergado_list_projects` | read | List projects |
| `mergado_get_project` | read | Get project |
| `mergado_list_products` | read | List products |
| `mergado_get_product` | read | Get product |
| `mergado_get_product_stats` | read | Get product statistics |
| `mergado_mark_product_dirty` | **write** | Mark product for rule re-run |
| `mergado_list_rules` | read | List rules |
| `mergado_get_rule` | read | Get rule |
| `mergado_list_import_logs` | read | List import logs |
| `mergado_list_feed_audits` | read | List feed audits |
| `mergado_get_feed_audit` | read | Get feed audit |
| `mergado_list_feed_audit_issues` | read | List feed audit issues |
| `mergado_feed_issues_report` | read | Feed issues report |
| `mergado_usage_status` | meta | Usage status (free-tier meter) |
| `mergado_request_feature` | meta | Request a missing feature |
| `mergado_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mergado_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mergado/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mergado_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mergado_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mergado_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
