# AFAS Software MCP by usefulapi

Use your [AFAS Software](https://www.afas.nl) account from Claude, Cursor, or any MCP client. Browse the connectors your AFAS app connector activates, and read their fields and records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://afas-software.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://afas-software.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http afas-software https://afas-software.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=afas-software&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fafas-software.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "afas-software": {
      "url": "https://afas-software.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your AFAS Software credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/afas-software/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **AFAS environment ID** (the number in your AFAS address, for example 12345 from O12345AA), the **environment type** and an **AFAS app connector token** (created in Profit under General → Management → App connector). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `afas_get_metainfo` | read | List connectors |
| `afas_get_connector_meta` | read | Get connector fields |
| `afas_get_connector` | read | Read a connector |
| `afas_usage_status` | meta | Usage status (free-tier meter) |
| `afas_request_feature` | meta | Request a missing feature |
| `afas_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `afas_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/afas-software/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `afas_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `afas_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `afas_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
