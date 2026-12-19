# Handoff MCP by usefulapi

Use your [Handoff](https://handoff.ai) account from Claude, Cursor, or any MCP client. Read construction estimates and AI presets, and get download links for estimate files, through the Handoff Enterprise API. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://handoff.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://handoff.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http handoff https://handoff.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=handoff&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhandoff.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "handoff": {
      "url": "https://handoff.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Handoff credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/handoff/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Handoff client ID** and a **Handoff client secret**, which Handoff issues for your company's API access. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `handoff_list_estimates` | read | List estimates |
| `handoff_get_estimate` | read | Get an estimate |
| `handoff_get_estimate_file_download` | read | Get an estimate file link |
| `handoff_get_trade_report_summary` | read | Get a trade report summary |
| `handoff_get_presets` | read | Get AI presets |
| `handoff_get_preset_history` | read | List AI preset versions |
| `handoff_get_preset_version` | read | Get an AI preset version |
| `handoff_usage_status` | meta | Usage status (free-tier meter) |
| `handoff_request_feature` | meta | Request a missing feature |
| `handoff_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `handoff_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/handoff/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `handoff_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `handoff_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `handoff_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
